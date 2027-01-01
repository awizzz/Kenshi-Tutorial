"""Build src/data.json from an installed copy of Kenshi.

usage: python tools/extract.py "<path to Kenshi>"
Needs numpy, opencv-python and pillow to trace the map outlines.
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

import fcs

Image.MAX_IMAGE_PIXELS = None

GAME = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "src" / "data.json"

WEAPON, ARMOUR, ITEM, RACE, FACTION, TOWN, RESEARCH = 2, 3, 4, 7, 10, 13, 21
SQUAD, START, CAMPAIGN, REGION, FARM, RESOURCES, CROSSBOW, LIMB = 52, 64, 93, 95, 97, 99, 107, 111
GRADES_BY_MAKER, TOWNLIST, ROAD = 51, 38, 53
WORLD = 64 * 4608  # world width in units; 10 units = 1 metre
MAP = 1000         # map width used by the site

world = fcs.merge(GAME / "data" / f for f in
                  ("gamedata.base", "Newwworld.mod", "Dialogue.mod", "rebirth.mod"))


def translation(path):
    path = GAME / "locale" / "fr_FR" / path
    return {r["sid"]: r["name"] for r in fcs.load(path)} if path.exists() else {}


FR = translation("fr_FR.translation")
FR_SHIPPED = translation("_VF_origine/fr_FR.translation")


def of(kind):
    return [r for r in world.values() if r["type"] == kind]


def en(sid):
    return world[sid]["name"].strip() if sid in world else None


def names(rec):
    """French name, English name, and the shipped French name when it differs."""
    e = rec["name"].strip()
    f = (FR.get(rec["sid"]) or e).strip()
    out = {"fr": f, "en": e}
    old = (FR_SHIPPED.get(rec["sid"]) or "").strip()
    if old and old.lower() != f.lower():
        out["old"] = old
    return out


def fr(sid):
    return (FR.get(sid) or en(sid) or "").strip()


def num(v, digits=2):
    v = round(float(v), digits)
    return int(v) if v == int(v) else v


def pick(rec, **keys):
    return {k: num(rec["fields"].get(src, 0)) for k, src in keys.items()}


def refs(rec, group):
    return {k: v for k, v in rec["refs"].get(group, {}).items() if k in world}


# --- characters -------------------------------------------------------------

PLAYABLE = ["Greenlander", "Scorchlander", "Shek", "Hive Prince",
            "Hive Worker Drone", "Hive Soldier Drone", "Skeleton"]
BODY = {"Head": "head", "Chest": "chest", "Stomach": "stomach", "Left Arm": "arm", "Left Leg": "leg"}


def races():
    out = []
    for r in of(RACE):
        if r["name"] not in PLAYABLE:
            continue
        f = r["fields"]
        out.append({
            **names(r),
            **pick(r, str="strength", dex="dexterity", hunger="hunger rate", bleed="bleed rate",
                   heal="heal rate", slow="speed min skill", fast="speed max skill",
                   vision="vision range mult", swim="swim speed mult", blood="max blood"),
            "swims": f["swims"],
            "hp": {BODY[en(k)]: v[1] for k, v in refs(r, "combat anatomy").items() if en(k) in BODY},
            "good": sorted({v for k, v in f.items() if k.startswith("stats good") and v}),
            "bad": sorted({v for k, v in f.items() if k.startswith("stats bad") and v}),
            "no": [s for s in ("hats", "shirts", "shoes") if f.get("no " + s)],
        })
    return sorted(out, key=lambda r: PLAYABLE.index(r["en"]))


# squads drawn at random have no head count in the files
PEOPLE = {"Son of a Captain": 1, "The Cannibal Hunters": 2, "The Holy Sword": 1}


def starts():
    out = []
    for r in of(START):
        f = r["fields"]
        people = pets = 0
        for s, v in refs(r, "squad").items():
            squad = world[s]
            n = v[0] or 1
            for g in ("leader", "squad", "squad2"):
                people += n * sum(max(1, c[0]) for c in refs(squad, g).values())
            pets += n * sum(max(1, c[0]) for c in refs(squad, "animals").values())
        out.append({
            **names(r), "money": f["money"], "difficulty": f["difficulty"], "style": f["style"],
            "people": PEOPLE.get(r["name"], people), "pets": pets,
            "towns": [fr(t) for t in refs(r, "town")],
            "races": [fr(t) for t in refs(r, "force race")],
            "relations": {fr(k): v[0] for k, v in refs(r, "faction relations").items()},
        })
    return out


# --- gear -------------------------------------------------------------------

WEAPON_CLASS = {0: "katana", 1: "sabre", 2: "blunt", 3: "heavy", 4: "hacker", 8: "polearm"}


def weapons():
    out = []
    for r in of(WEAPON):
        f = r["fields"]
        if f["skill category"] not in WEAPON_CLASS or r["name"].startswith("_"):
            continue
        out.append({
            **names(r), "class": WEAPON_CLASS[f["skill category"]],
            **pick(r, cut="cut damage multiplier", blunt="blunt damage multiplier",
                   bleed="bleed mult", pen="armour penetration", atk="attack mod",
                   dfn="defence mod", indoor="indoors mod", reach="length",
                   animal="animal damage mult", robot="robot damage mult", human="human damage mult"),
        })
    return out


def grades():
    out = {}
    for maker in of(GRADES_BY_MAKER):
        for k, v in refs(maker, "weapon models").items():
            out.setdefault(k, {**names(world[k]), "level": v[0], "by": []})["by"].append(maker["name"])
    return sorted(out.values(), key=lambda g: g["level"])


SLOTS = {3: "head", 5: "body", 6: "legs", 8: "shirt", 9: "boots", 14: "belt"}
CLASSES = {0: "cloth", 1: "light", 2: "medium", 3: "heavy"}


def armour():
    out = []
    for r in of(ARMOUR):
        f = r["fields"]
        cover = {en(k): v[0] for k, v in refs(r, "part coverage").items()}
        arm = max(cover.get("Left Arm", 0), cover.get("Right Arm", 0))
        leg = max(cover.get("Left Leg", 0), cover.get("Right Leg", 0))
        out.append({
            **names(r), "slot": SLOTS.get(f["slot"], f["slot"]), "class": CLASSES.get(f["class"], f["class"]),
            "cover": [cover.get("Head", 0), cover.get("Chest", 0), cover.get("Stomach", 0), arm, leg],
            **pick(r, atk="combat attk bonus", dfn="combat def bonus", unarmed="unarmed bonus",
                   dodge="dodge mult", dex="dexterity mult",
                   run="athletics mult", speed="combat speed mult", ranged="ranged skill mult",
                   weather="weather protection amount"),
            # a few rags carry a broken -1 here; the game treats them as neutral
            "stealth": num(max(f["stealth mult"], 0) or 1),
            "protects": sorted({v for k, v in f.items() if re.match(r"weather protection\d", k) and v}),
        })
    return out


def crossbows():
    return [{**names(r), **pick(r, dmgMin="pierce damage min 0", dmgMax="pierce damage max 1",
                                range="range", rangeMax="range 1", reloadSlow="reload time max",
                                reloadFast="reload time min 1", bleed="bleed mult", skill="accuracy perfect skill")}
            for r in of(CROSSBOW)]


LIMB_NAMES = {
    "Economy Arm": "Bras économique", "Economy Leg": "Jambe économique",
    "Hiver Arm": "Bras de la Ruche", "Hiver Leg": "Jambe de la Ruche",
    "Industrial Lifter Arm": "Bras de levage industriel", "KLR Series Arm": "Bras série KLR", "KLR Series Leg": "Jambe série KLR",
    "Skeleton Arm": "Bras de Squelette", "Skeleton Leg": "Jambe de Squelette",
    "Steady Arm": "Bras stable", "Stealth Leg": "Jambe furtive", "Scout Leg": "Jambe d'éclaireur",
    "Thief's Arm": "Bras de voleur", "Thieves Arm": "Bras de voleur", "Scout Legs": "Jambe d'éclaireur",
}


def limbs():
    out = []
    for r in of(LIMB):
        m = re.match(r"(.*) \(left\)$", r["name"])
        if not m:
            continue
        f, base = r["fields"], m[1].strip()
        stats = {}
        for key in ("strength", "dexterity", "athletics", "stealth", "thievery", "ranged", "swimming"):
            lo, hi = num(f[key + " mult"]), num(f[key + " mult 1"])
            if (lo, hi) != (1, 1):
                stats[key] = [lo, hi]
        out.append({"fr": LIMB_NAMES.get(base, base), "en": base, "part": "arm" if f["slot"] == 50 else "leg",
                    "hp": [f["HP"], f["HP 1"]], "stats": stats,
                    "unarmed": [f["unarmed damage bonus"], f["unarmed damage bonus 1"]]})
    return out


def food():
    out = []
    for r in of(ITEM):
        f = r["fields"]
        if f.get("item function") != 3:
            continue
        out.append({**names(r), "feeds": num(f["charges"]), "value": f["value"],
                    "from": [[fr(k), num(v[0] / 100)] for k, v in refs(r, "ingredients").items()]})
    return sorted(out, key=lambda x: -x["feeds"])


CROPS = {"Wheat": "Wheatstraw", "Seaweed": "Riceweed", "Zuchini": "Greenfruit",
         "Cactus": "Cactus", "Cotton": "Cotton", "Hemp": "Hemp"}


def crops():
    """Yield of each outdoor crop on each of the three soil types."""
    item = {r["name"]: r["sid"] for r in of(ITEM)}
    out = {}
    for r in of(FARM):
        crop = CROPS.get(r["name"].split(" ")[0])
        if crop and not r["fields"].get("inside"):
            out[crop] = {"fr": fr(item[crop]) if crop in item else crop, "en": crop,
                         **pick(r, arid="arid", green="green", swamp="swamp")}
    return list(out.values())


def research():
    out = []
    for r in of(RESEARCH):
        f = r["fields"]
        if r["name"].startswith("_") or "TEMPLATE" in r["name"]:
            continue
        out.append({**names(r), "level": f["level"], "hours": f["time"], "blueprint": f["blueprint only"],
                    "group": f.get("category", ""),
                    "cost": [[fr(k), v[0]] for k, v in refs(r, "cost").items()],
                    "needs": [fr(k) for k in refs(r, "requirements")]})
    return sorted(out, key=lambda x: (x["level"], x["group"], x["fr"]))


# --- world ------------------------------------------------------------------

def level_records(kind):
    for part in ("Newwworld", "rebirth"):
        for r in fcs.load(GAME / "data/newland/leveldata" / part / "leveldata.level"):
            if r["type"] == kind:
                yield r


def to_map(x, z):
    return [num((x / WORLD + 0.5) * MAP, 1), num((z / WORLD + 0.5) * MAP, 1)]


def read_areas():
    img = np.asarray(Image.open(GAME / "data/newland/land/areasmap.tga").convert("RGB")).astype(np.int32)
    return (img[..., 0] << 16) | (img[..., 1] << 8) | img[..., 2]


AREAS = read_areas()
REGION_AT = {r["fields"]["index"]: r for r in of(REGION) if r["name"] != "NONE"}


def region_at(x, z):
    n = AREAS.shape[0]
    col = min(n - 1, max(0, int((x / WORLD + 0.5) * n)))
    row = min(n - 1, max(0, int((z / WORLD + 0.5) * n)))
    return REGION_AT.get(int(AREAS[row, col]))


TOWN_KIND = {1: "outpost", 2: "town", 3: "village", 4: "ruin", 5: "camp", 6: "fort", 9: "lair", 7: "lair"}


def town_instances():
    placed = {}
    for r in level_records(TOWNLIST):
        for iid, target, where, _ in r["instances"]:
            if target in world:
                placed[iid] = (world[target], where)
    return placed.values()


def towns():
    out = []
    for r, (x, _, z, *_rest) in town_instances():
        kind = TOWN_KIND.get(r["fields"]["type"])
        if not kind or "marker" in r["name"].lower():
            continue
        owner = next(iter(refs(r, "faction")), None)
        area = region_at(x, z)
        out.append({**names(r), "kind": kind, "at": to_map(x, z), "owner": fr(owner) if owner else "",
                    "region": area["name"] if area else ""})
    return sorted(out, key=lambda t: t["fr"])


def outline(mask, eps, min_area):
    found, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    k = MAP / mask.shape[0]
    paths = []
    for c in found:
        if cv2.contourArea(c) * k * k < min_area:
            continue
        pts = cv2.approxPolyDP(c, eps, True)[:, 0] * k
        paths.append([[num(a, 1), num(b, 1)] for a, b in pts])
    return paths


def coast():
    img = Image.open(GAME / "data/gui/gfx/GUI_Map.dds").convert("RGB").resize((2000, 2000))
    a = np.asarray(img).astype(int)
    sea = (a[..., 2] >= a[..., 0] - 2) & (a[..., 1] >= a[..., 0]) & (a[..., 2] > 85)
    land = cv2.medianBlur((~sea).astype(np.uint8) * 255, 9)
    return outline(land, 1.6, 6)


def roads():
    out = []
    for r in level_records(ROAD):
        if r["fields"].get("hidden"):
            continue
        pts = np.array([to_map(i[2][0], i[2][2]) for i in r["instances"]], np.float32)
        if len(pts) < 2 or cv2.arcLength(pts, False) < 3:
            continue
        pts = cv2.approxPolyDP(pts.reshape(-1, 1, 2), 0.5, False)[:, 0]
        out.append([[num(a, 1), num(b, 1)] for a, b in pts])
    return out


# world states that are false when a new game begins
FALSE_AT_START = re.compile(r"not alive|not ok|killed|imprisoned|enemy of|ally of|dead|destroyed|kidnap", re.I)


def holds_at_start(rec):
    return all(bool(v[0]) != bool(FALSE_AT_START.search(en(k)))
               for k, v in refs(rec, "world state").items())


# attack or capture on sight, whatever their "default relation" says
HOSTILE = {"Band of Bones", "Berserkers", "Black Desert Ninjas", "Black Dog", "Black Dragon Ninjas", "Crab Raiders",
           "Crabs", "Gorillos", "Grayflayers", "Kral's Chosen", "Land Bat", "Manhunters", "Raptors", "Reavers",
           "Red Sabres", "Sand ninjas", "Shrieking Bandits", "Skeleton Bandits", "Skimmers", "Skin Bandits",
           "Swamp Ninjas", "Wolves"}

def squad(sid):
    """Average head count and combat level of a squad."""
    rec, total, level, health = world[sid], 0, 0, 0
    animals = []
    for group in ("leader", "squad", "squad2", "animals"):
        for k, v in refs(rec, group).items():
            m = world[k]
            n = 1 if group == "leader" else (v[0] + max(v[0], v[1])) / 2
            f = m["fields"]
            skill = max(f.get("combat stats", 0), f.get("unarmed stats", 0))
            for s in refs(m, "stats"):
                sf = world[s]["fields"]
                skill = max(skill, (sf.get("attack", 0) + sf.get("defence", 0)) / 2)
            body = [v[1] for race in refs(m, "race") for v in refs(world[race], "combat anatomy").values()]
            health += n * (sum(body) / len(body) if body else 100)
            total, level = total + n, level + n * skill
            if group == "animals":
                animals.append(k)
    if not total:
        return None
    owner = next(iter(refs(rec, "faction")), None)
    only_animals = animals and not refs(rec, "squad") and not refs(rec, "leader")
    if only_animals:
        plans = " ".join(en(k) for k in refs(rec, "AI packages"))
        who, hostile = animals[0], bool(re.search(r"agg?ress?ive|Hunter", plans))
    else:
        who = owner
        relation = world[owner]["fields"].get("default relation", 0) if owner else 0
        hostile = relation < 0 or (owner and en(owner) in HOSTILE)
    return {"who": who, "n": total, "level": level / total, "hp": health / total, "hostile": hostile}


def encounters(region):
    seen = defaultdict(lambda: [0, 0, 0, False, 0])
    for k, v in refs(region, "homeless spawns").items():
        rec = world[k]
        if not holds_at_start(rec) or re.search(r"broken|diaspora|strengthened|weakened|\(post\)", rec["name"]):
            continue
        s = squad(k)
        if not s or not s["who"] or s["n"] > 60:
            continue
        e = seen[s["who"]]
        e[0] += v[0]
        e[1] += v[0] * s["n"]
        e[2] += v[0] * s["level"]
        e[3] = s["hostile"]
        e[4] += v[0] * s["hp"]
    total = sum(e[0] for e in seen.values())
    out = [{"fr": fr(k), "en": en(k), "share": num(100 * e[0] / total, 0), "n": num(e[1] / e[0], 0),
            "level": num(e[2] / e[0], 0), "hp": num(e[4] / e[0], 0), "hostile": e[3]} for k, e in seen.items() if e[0]]
    return sorted(out, key=lambda e: -e["share"])


def nests(region):
    found = refs(region, "nests")
    total = sum(v[0] for v in found.values()) or 1
    out = []
    for k, v in found.items():
        if not holds_at_start(world[k]):
            continue
        squads = [s for s in (squad(r) for r in refs(world[k], "roaming squads")) if s]
        if not squads:
            continue
        level = max(s["level"] for s in squads)
        n = max(s["n"] for s in squads)
        if not any(s["hostile"] for s in squads):
            continue
        out.append({"fr": fr(k), "en": en(k), "share": num(100 * v[0] / total, 0), "n": num(n, 0), "level": num(level, 0),
                    "hp": num(max(s["hp"] for s in squads), 0)})
    return sorted(out, key=lambda e: -e["share"])


WEATHER = {1: "dust", 2: "acid", 3: "burn", 4: "gas"}


def hazards(region):
    found = set()
    for s in refs(region, "seasons"):
        for group in world[s]["refs"].values():
            for k in group:
                if k in world and world[k]["type"] == 80:
                    kind = world[k]["fields"].get("affect type", 0)
                    if kind in WEATHER:
                        found.add(WEATHER[kind])
    f = region["fields"]
    if f.get("acidic water", 0) > 0:
        found.add("acid water")
    if f.get("acidic ground", 0) > 0:
        found.add("acid ground")
    return sorted(found)


def threat(groups):
    """Combat level of the hostile groups met, nudged up by head count and health."""
    weight = sum(g["share"] for g in groups)
    if not weight:
        return 0
    return sum(g["share"] * g["level"] * (max(g["n"], 1) * g["hp"] / 100) ** 0.3 for g in groups) / weight


def regions():
    out = []
    for index, r in REGION_AT.items():
        mask = (AREAS == index).astype(np.uint8) * 255
        if not mask.any():
            continue
        big = cv2.GaussianBlur(cv2.resize(mask, (1024, 1024), interpolation=cv2.INTER_CUBIC), (0, 0), 4)
        shape = outline((big > 118).astype(np.uint8), 1.2, 25)
        if not shape:
            continue
        res = next((world[k] for k in refs(r, "resources")), None)
        soil = {}
        if res:
            soil = pick(res, water="water mult", iron="iron mult", copper="copper mult", stone="stone mult",
                        fertile="farming mult", arid="arid", green="green", swamp="swamp")
        met, dens = encounters(r), nests(r)
        weather = hazards(r)
        # burning ground hurts on its own, before any fight
        danger = max(threat([e for e in met if e["hostile"]]), threat(dens)) + (15 if "acid ground" in weather else 0)
        out.append({**names(r), "shape": shape, "soil": soil, "met": met[:9], "nests": dens[:5],
                    "hazards": weather, "danger": num(danger, 0)})
    return sorted(out, key=lambda r: r["fr"])


# --- who visits an outpost ----------------------------------------------------

def visits():
    """Campaigns a new faction can trigger simply by building near a town."""
    homes = defaultdict(list)
    for r, (x, _, z, *_rest) in town_instances():
        for owner in refs(r, "faction"):
            homes[owner].append(to_map(x, z))
    out = []
    for faction in of(FACTION):
        owner, places = faction["sid"], homes.get(faction["sid"], [])
        lands = [en(k) for k in refs(faction, "biomes")]
        if not places and not lands:
            continue
        for k in refs(faction, "campaigns"):
            r = world[k]
            if re.search(r"\((killed|Phoenix)|Bugmaster|battleborn", r["name"]):
                continue
            f = r["fields"]
            if r["type"] != CAMPAIGN or not f.get("territorial triggers") or not holds_at_start(r):
                continue
            if f.get("chance per day", 0) <= 0 or f.get("range far", 0) <= 0:
                continue
            spared = [re.sub(r"^Player is ally of ", "", en(s)) for s in refs(r, "world state")
                      if en(s).startswith("Player is ally of")]
            out.append({"id": r["name"].strip(), "title": f.get("display name", ""), "fr": fr(owner), "en": en(owner),
                        "hostile": bool(f.get("is hostile")), "chance": num(f["chance per day"]),
                        "near": num(f.get("range near", 0)), "far": num(f["range far"]),
                        "every": num(f.get("repeat limit", 0), 0), "men": f.get("num forces", 0),
                        "pop": f.get("target population min", 0), "size": f.get("target tech level >=", 0),
                        "spared": spared, "homes": places, "lands": lands,
                        "never": [] if f.get("ignores nogo zones") else [en(k) for k in refs(faction, "no-go zones")]})
    return out


data = {
    "version": re.search(r"[\d.]+", (GAME / "currentVersion.txt").read_text())[0],
    "races": races(), "starts": starts(), "weapons": weapons(), "grades": grades(), "armour": armour(),
    "crossbows": crossbows(), "limbs": limbs(), "food": food(), "crops": crops(), "research": research(),
    "towns": towns(), "regions": regions(), "roads": roads(), "coast": coast(), "visits": visits(),
}
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
print(OUT, f"{OUT.stat().st_size // 1024} KB", {k: len(v) for k, v in data.items() if k != "version"})

"use strict";
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
const pct = v => `${nf.format(Math.round(v * 100))} %`;
const METRES = 29.4912; // metres per map unit

const SKILL = {
  2: "Attaque", 3: "Travail manuel", 4: "Science", 5: "Ingénierie", 6: "Robotique", 7: "Forge d'armes",
  8: "Forge d'armures", 9: "Médecine", 10: "Larcin", 11: "Tourelles", 12: "Agriculture", 13: "Cuisine",
  16: "Furtivité", 17: "Athlétisme", 21: "Robustesse", 24: "Perception", 28: "Armes lourdes", 32: "Esquive", 37: "Crochetage",
};
const WEAPON = { katana: "Katanas", sabre: "Sabres", hacker: "Hachoirs", blunt: "Contondantes", heavy: "Armes lourdes", polearm: "Armes d'hast" };
const SLOT = { head: "Tête", body: "Torse", shirt: "Chemise", legs: "Jambes", boots: "Pieds", belt: "Ceinture" };
const WEIGHT = { cloth: "Tissu", light: "Légère", medium: "Moyenne", heavy: "Lourde" };
const WEATHER = { 1: "poussière", 2: "acide", 3: "chaleur", 4: "gaz" };
const HAZARD = { dust: "tempêtes de sable", acid: "pluie acide", burn: "chaleur brûlante", gas: "gaz toxique", "acid water": "eau acide", "acid ground": "sol acide" };
const LIMB = { strength: "Force", dexterity: "Dextérité", athletics: "Athlétisme", stealth: "Furtivité", thievery: "Larcin", ranged: "Tir", swimming: "Nage" };
const DANGER = [
  { max: 0, name: "Rien de listé", note: "Le jeu n'y fait apparaître aucun groupe hostile. Un lieu précis peut l'être." },
  { max: 37, name: "Début de partie", note: "Praticable tôt, si tu sais fuir." },
  { max: 52, name: "Équipé", note: "Armure complète, quatre ou cinq personnages." },
  { max: 70, name: "Escouade entraînée", note: "Compétences vers 40, un médecin, des arbalètes." },
  { max: 999, name: "Fin de partie", note: "Compétences au-delà de 60. N'y va pas pour voir." },
];
const level = r => DANGER.findIndex(d => r.danger <= d.max);
const KIND = { town: "Ville", village: "Village", outpost: "Avant-poste", fort: "Fort", ruin: "Ruine", lair: "Repaire", camp: "Camp d'esclaves" };

// What each outpost event means for the player. Keys are campaign ids from the game files.
const VISIT = {
  "HN Visit Prayer": ["Jour de prière", "Des prêtres viennent faire prier la base. Envoie un humain leur parler."],
  "Empire Visit TaxMan": ["Collecteur d'impôts", "Il revient ensuite tous les 4 ou 5 jours. Refuser amène une trentaine de soldats."],
  "Traders Guild Visit TaxMan": ["Envoyé de la Guilde", "La Guilde des Marchands réclame sa part."],
  "Merchant visit": ["Caravane marchande", "Elle achète et vend sur place."],
  "Merchant Hive visit  (materials)": ["Marchand de matériaux", "Une caravane de la Ruche."],
  "Merchant Hive visit (crops)": ["Marchand de récoltes", "Une caravane de la Ruche."],
  "Merchant Animals nomad": ["Marchand de bêtes", "Des nomades vendent leurs animaux."],
  "dustbandit Invasion with demands": ["Racket", "Ils demandent de quoi manger ou payer. Revient tant que le Roi des Poussières est en vie."],
  "cannibal standard raid": ["Raid cannibale", "Ils emportent les vaincus vivants."],
  "cannibal standard raid scrawny": ["Horde de cannibales maigres", "Faibles, mais très nombreux."],
  "cannibal boss raid": ["Grand raid cannibale", "Mené par leur chef."],
  "Slave raid": ["Rafle d'esclavagistes", "Ils enchaînent ceux qui tombent."],
  "Shek Visit Tribute": ["Tribut des Sheks", "Il faut déjà une vraie base pour les intéresser."],
  "Shek Krals Chosen Raid": ["Défi des Élus de Kral", "Ils viennent se battre, pas piller."],
  "Kidnap - Southern Hive Sacrifice": ["Enlèvement", "La Ruche du Sud vient chercher quelqu'un."],
  "Fog standard raid": ["Horde du brouillard", "Ils dévorent les blessés."],
  "Black Dragon Ninja standard raid": ["Raid de ninjas", "Petit groupe, rapide."],
  "Swamp Red Sabre Assault": ["Assaut des Sabres Rouges", "Un des gangs du Marécage."],
  "Reaver slave raid": ["Rafle des Ravageurs", "Ils veulent des esclaves pour leur armée."],
  "Crab Raider standard raid": ["Raid des Crabeurs", "Avec leurs crabes."],
  "gurgler standard raid": ["Raid de la côte", "Des hommes-poissons en masse."],
};
const SPARED = { "UC": "les Cités Unies", "Anti slavers": "les Anti-Esclavagistes", "Flotsam": "les Ninjas de Flotsam", "Shek Kingdom": "le Royaume Shek", "Traders Guild": "la Guilde des Marchands", "Slave Traders": "les Vendeurs d'Esclaves", "Reavers": "les Ravageurs", "crab raiders": "les Crabeurs" };

let D, map;

// --- routing ---------------------------------------------------------------
function show() {
  let id = location.hash.slice(1) || "accueil", region = null;
  if (id.startsWith("region-")) { region = id.slice(7); id = "carte"; }
  if (!document.getElementById("v-" + id)) id = "accueil";
  for (const v of $$(".view")) v.classList.toggle("on", v.id === "v-" + id);
  for (const a of $$(".index a")) {
    const on = a.hash === "#" + id;
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    if (on && a.closest(".index").scrollWidth > innerWidth) a.scrollIntoView({ inline: "center", block: "nearest" });
  }
  scrollTo(0, 0);
  if (!D) return;
  const slot = $(`#v-${id} [data-map]`);
  if (slot) {
    map.mount(slot);
    if (region) map.openRegion(region);
  }
}

// --- map -------------------------------------------------------------------
function makeMap() {
  const byName = new Map(D.regions.map(r => [r.en, r]));
  const path = shapes => shapes.map(s => "M" + s.map(p => p.join(" ")).join("L") + "Z").join("");
  const area = s => Math.abs(s.reduce((a, p, i) => { const q = s[(i + 1) % s.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
  const middle = r => {
    const s = r.shape.reduce((a, b) => area(b) > area(a) ? b : a);
    // widest horizontal slice, near the vertical middle: keeps the label inside odd shapes
    const ys = s.map(p => p[1]), top = Math.min(...ys), bottom = Math.max(...ys);
    let best = { w: -1 };
    for (let k = .3; k <= .71; k += .1) {
      const y = top + (bottom - top) * k, xs = [];
      s.forEach((p, i) => { const q = s[(i + 1) % s.length]; if ((p[1] > y) !== (q[1] > y)) xs.push(p[0] + (y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); });
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > best.w) best = { w: xs[i + 1] - xs[i], x: (xs[i] + xs[i + 1]) / 2, y };
    }
    return best;
  };

  const el = document.createElement("div");
  el.className = "map";
  el.innerHTML = `<div class="stage">
    <svg viewBox="0 0 1000 1000" role="img" aria-label="Carte de Kenshi, régions colorées par danger">
      <path class="coast" d="${path(D.coast)}"/>
      <g class="regs">${D.regions.map(r => `<path class="reg d${level(r)}" data-r="${esc(r.en)}" d="${path(r.shape)}"><title>${esc(r.fr)}</title></path>`).join("")}</g>
      <path class="road" d="${D.roads.map(r => "M" + r.map(p => p.join(" ")).join("L")).join("")}"/>
      <g class="towns"></g><g class="names"></g><g class="mark"></g>
    </svg>
    <div class="zoom"><button type="button" id="z-in" aria-label="Zoomer">+</button><button type="button" id="z-out" aria-label="Dézoomer">−</button></div>
  </div>
  <div class="panel" aria-live="polite"></div>
  <div class="keys">
    ${DANGER.slice(1).map((d, i) => `<span><i class="d${i + 1}"></i>${d.name}</span>`).join("")}
    <label><input type="checkbox" id="k-places" checked>Villes</label>
    <label><input type="checkbox" id="k-ruins">Ruines et repaires</label>
    <label><input type="checkbox" id="k-roads" checked>Routes</label>
  </div>`;
  const svg = $("svg", el), panel = $(".panel", el);
  const labels = D.regions.map(r => ({ r, ...middle(r) }));
  let box = { x: 0, y: 0, s: 1000 }, at = null;

  const shown = t => ["ruin", "lair"].includes(t.kind) ? $("#k-ruins", el).checked : $("#k-places", el).checked;
  function dot(t, u) {
    const [x, y] = t.at, c = `class="town town-${t.kind}" stroke-width="${1.2 * u}" data-t="${D.towns.indexOf(t)}"`;
    const r = (t.kind === "town" ? 6 : 4.2) * u;
    const tip = `<title>${esc(t.fr)}${t.owner ? ", " + esc(t.owner) : ""}</title>`;
    if (t.kind === "town") return `<rect ${c} x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}">${tip}</rect>`;
    if (t.kind === "ruin" || t.kind === "lair") return `<path ${c} d="M${x} ${y - r}L${x + r} ${y + r}L${x - r} ${y + r}Z">${tip}</path>`;
    return `<circle ${c} cx="${x}" cy="${y}" r="${r}">${tip}</circle>`;
  }
  function draw() {
    svg.setAttribute("viewBox", `${box.x} ${box.y} ${box.s} ${box.s}`);
    const k = 1000 / box.s, px = box.s / (svg.clientWidth || 700), u = Math.min(px, 1.4);
    svg.classList.toggle("zoomed", k > 1.05);
    $(".road", el).style.display = $("#k-roads", el).checked ? "" : "none";
    const places = D.towns.filter(shown);
    $(".towns", el).innerHTML = places.map(t => dot(t, u)).join("");
    const taken = [], out = [];
    const put = (x, y, text, size, cls = "") => {
      const w = text.length * size * .56, b = [x - w / 2, y - size, x + w / 2, y + size * .3];
      if (taken.some(t => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1])) return;
      taken.push(b);
      out.push(`<text class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size.toFixed(2)}" stroke-width="${(size * .28).toFixed(2)}">${esc(text)}</text>`);
    };
    const big = ["The Hub", "Squin", "Stack", "Mongrel", "Admag", "Heft", "Sho-Battai", "World's End", "Shark", "Black Scratch"];
    const rank = t => t.kind === "town" ? (big.includes(t.en) ? 0 : 1) : t.kind === "ruin" || t.kind === "lair" ? 3 : 2;
    for (const t of places.filter(t => rank(t) === 0 || (k > 1.9 && rank(t) === 1) || (k > 3 && rank(t) >= 2)).sort((a, b) => rank(a) - rank(b)))
      put(t.at[0], t.at[1] - 9 * u, t.fr, 14 * px);
    for (const l of labels) {
      const size = 13 * px;
      if (l.r.fr.length * size * .5 < l.w * 1.25) put(l.x, l.y, l.r.fr, size, level(l.r) === 4 ? "onred" : "");
    }
    $(".names", el).innerHTML = out.join("");
    $(".mark", el).innerHTML = at ? `<circle class="pin w" cx="${at[0]}" cy="${at[1]}" r="${13 * px}" stroke-width="${7 * px}"/><circle class="pin" cx="${at[0]}" cy="${at[1]}" r="${13 * px}" stroke-width="${3 * px}"/>` : "";
  }
  const clamp = () => { box.s = Math.min(1000, Math.max(90, box.s)); box.x = Math.min(1000 - box.s, Math.max(0, box.x)); box.y = Math.min(1000 - box.s, Math.max(0, box.y)); };
  const zoom = (f, x = box.x + box.s / 2, y = box.y + box.s / 2) => {
    const s = Math.min(1000, Math.max(90, box.s * f));
    box = { s, x: x - (x - box.x) * s / box.s, y: y - (y - box.y) * s / box.s };
    clamp(); draw();
  };
  const toMap = e => { const b = svg.getBoundingClientRect(), side = Math.min(b.width, b.height); return [box.x + (e.clientX - b.left - (b.width - side) / 2) / side * box.s, box.y + (e.clientY - b.top - (b.height - side) / 2) / side * box.s]; };

  const fingers = new Map();
  let drag = null;
  svg.addEventListener("pointerdown", e => {
    fingers.set(e.pointerId, e);
    drag = { x: e.clientX, y: e.clientY, box: { ...box }, moved: false, two: fingers.size > 1 };
  });
  svg.addEventListener("pointermove", e => {
    if (!fingers.has(e.pointerId) || !drag) return;
    const before = [...fingers.values()];
    fingers.set(e.pointerId, e);
    if (fingers.size === 2) {
      const gap = l => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY), now = [...fingers.values()];
      const mid = toMap({ clientX: (now[0].clientX + now[1].clientX) / 2, clientY: (now[0].clientY + now[1].clientY) / 2 });
      drag.moved = true;
      zoom(gap(before) / gap(now), ...mid);
      return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (drag.two || (!drag.moved && Math.hypot(dx, dy) < 6)) return;
    if (!drag.moved) { drag.moved = true; svg.setPointerCapture(e.pointerId); }
    const unit = box.s / svg.clientWidth;
    box.x = drag.box.x - dx * unit; box.y = drag.box.y - dy * unit;
    clamp(); draw();
  });
  const lift = e => {
    fingers.delete(e.pointerId);
    if (e.type === "pointerup" && drag && !drag.moved && !fingers.size) {
      const t = e.target.closest("[data-t]");
      pickPoint(t ? D.towns[+t.dataset.t].at : toMap(e), t && D.towns[+t.dataset.t]);
    }
    if (!fingers.size) drag = null;
  };
  svg.addEventListener("pointerup", lift);
  svg.addEventListener("pointercancel", lift);
  svg.addEventListener("wheel", e => { if (e.ctrlKey || box.s < 1000) { e.preventDefault(); zoom(e.deltaY > 0 ? 1.18 : 1 / 1.18, ...toMap(e)); } }, { passive: false });
  svg.addEventListener("dblclick", e => zoom(.55, ...toMap(e)));
  $("#z-in", el).onclick = () => zoom(.6);
  $("#z-out", el).onclick = () => zoom(1.7);
  $(".keys", el).addEventListener("change", draw);

  const inside = (p, s) => { let hit = false; s.forEach((a, i) => { const b = s[(i + 1) % s.length]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit; }); return hit; };
  const regionAt = p => D.regions.find(r => r.shape.some(s => inside(p, s)));

  function visits(p, r) {
    return D.visits.map(v => {
      if (r && v.never.includes(r.en)) return null;
      const gap = Math.min(...v.homes.map(h => Math.hypot(h[0] - p[0], h[1] - p[1]) * METRES), Infinity);
      const near = gap <= v.near ? 1 : gap >= v.far ? 0 : (v.far - gap) / (v.far - v.near);
      const chance = v.chance * (r && v.lands.includes(r.en) ? 1 : near);
      return chance > .004 ? { v, chance } : null;
    }).filter(Boolean).sort((a, b) => b.v.hostile - a.v.hostile || b.chance - a.chance);
  }
  const often = (v, c) => {
    if (v.every > 1000) return c >= .3 ? "dans les premiers jours" : "tôt ou tard";
    return `tous les ${Math.round(Math.max(v.every, 1 / c))} jours environ`;
  };
  function pickPoint(p, town) {
    at = p;
    const r = regionAt(p);
    for (const e of $$(".reg", el)) e.classList.toggle("sel", !!r && e.dataset.r === r.en);
    draw();
    panel.innerHTML = r || town ? card(r, p, town) : `<h3>En mer</h3><p>Rien à bâtir ici. On peut nager, lentement, et presque sans défense.</p>`;
    panel.scrollTop = 0;
  }
  function card(r, p, town) {
    const d = r ? level(r) : 0;
    const head = town ? `<h3>${esc(town.fr)}</h3><p class="en">${esc(town.en)}<br>${KIND[town.kind]}${town.owner ? ", " + esc(town.owner) : ""}</p>` : "";
    if (!r) return head + "<p>Aucune région du jeu à cet endroit.</p>";
    const foes = r.met.filter(m => m.hostile), others = r.met.filter(m => !m.hostile);
    const group = m => `niv. ${m.level}, ${m.n > 1 ? "par " + m.n : "seul"}`;
    const come = visits(p, r), s = r.soil;
    const crops = D.crops.filter(c => Math.max(c.arid * s.arid, c.green * s.green, c.swamp * s.swamp) >= .7).map(c => esc(c.fr.toLowerCase()));
    return `${head}<h3${town ? ' style="margin-top:14px"' : ""}>${esc(r.fr)}</h3><p class="en">${esc(r.en)}</p>
      <span class="tag d${d}">${DANGER[d].name}</span><p>${DANGER[d].note}</p>
      ${r.hazards.length ? `<p><b>Météo :</b> ${r.hazards.map(h => HAZARD[h]).join(", ")}.</p>` : ""}
      ${foes.length ? `<h4>Ennemis croisés</h4><ul class="rows">${foes.map(m => `<li><b class="foe">${esc(m.fr)}</b><em>${group(m)}</em></li>`).join("")}</ul>` : ""}
      ${r.nests.length ? `<h4>Nids et camps</h4><ul class="rows">${r.nests.map(m => `<li><b class="foe">${esc(m.fr)}</b><em>${group(m)}</em></li>`).join("")}</ul>` : ""}
      ${others.length ? `<p style="margin-top:10px"><b>Passent aussi :</b> ${others.map(m => esc(m.fr)).join(", ")}.</p>` : ""}
      <h4>Le sol</h4>${[["water", "Eau"], ["fertile", "Fertilité"], ["iron", "Fer"], ["copper", "Cuivre"], ["stone", "Pierre"]].map(([k, n]) => `<div class="bar">${n}<u style="--w:${Math.min(100, (s[k] || 0) / 1.5 * 100)}%"></u></div>`).join("")}
      ${crops.length && s.fertile > .2 ? `<p>Pousse bien : ${crops.join(", ")}.</p>` : "<p>Presque rien n'y pousse dehors.</p>"}
      <h4>Si tu bâtis à ce point</h4>
      ${come.length ? `<ul class="rows">${come.map(({ v, chance }) => {
        const [name, note] = VISIT[v.id] || [v.title, ""];
        const extra = [v.pop > 1 ? `À partir de ${v.pop} habitants.` : "", v.spared.length ? `Jamais si tu es allié avec ${v.spared.map(x => SPARED[x] || x).join(" ou ")}.` : ""].join(" ");
        return `<li><b class="${v.hostile ? "foe" : ""}">${esc(name)}</b><em>${v.men} têtes</em><small>${esc(v.fr)}, ${often(v, chance)}. ${esc(note)} ${esc(extra)}</small></li>`;
      }).join("")}</ul>` : "<p>Personne en particulier, d'après les règles du jeu. Les groupes qui passent, eux, entreront si la porte est ouverte.</p>"}`;
  }

  return {
    mount(slot) { if (el.parentNode !== slot) slot.append(el); if (!at) { const hub = D.towns.find(t => t.en === "The Hub"); pickPoint([hub.at[0] + 6, hub.at[1] + 12]); } else draw(); },
    openRegion(id) {
      const r = D.regions.find(r => slug(r.en) === id);
      if (!r) return;
      const m = labels.find(l => l.r === r);
      box = { s: 420, x: m.x - 210, y: m.y - 210 }; clamp(); pickPoint([m.x, m.y]);
    },
    openTown(t) { $(["ruin", "lair"].includes(t.kind) ? "#k-ruins" : "#k-places", el).checked = true; box = { s: 260, x: t.at[0] - 130, y: t.at[1] - 130 }; clamp(); pickPoint(t.at, t); },
    redraw: draw, byName,
  };
}

// --- tables ----------------------------------------------------------------
const name = r => `<b>${esc(r.fr)}</b>${r.en !== r.fr ? `<small>${esc(r.en)}</small>` : ""}`;
const mult = v => v === 1 ? "" : `<span class="${v > 1 ? "up" : "down"}">${v > 1 ? "+" : "−"}${Math.round(Math.abs(v - 1) * 100)} %</span>`;
const plus = (v, unit = "") => !v ? "" : `<span class="${v > 0 ? "up" : "down"}">${v > 0 ? "+" : "−"}${nf.format(Math.abs(v))}${unit}</span>`;
const list = a => a.map(esc).join(", ");
const TABLES = {
  races: { cols: [
    ["Race", r => name(r), r => r.fr],
    ["PV tête / torse / membres", r => `${r.hp.head} / ${r.hp.chest} / ${r.hp.arm}`, r => r.hp.chest],
    ["Faim", r => r.hunger ? pct(r.hunger) : "aucune", r => r.hunger],
    ["Course max", r => r.fast, r => r.fast],
    ["Apprend vite", r => list([...(r.str > 1 ? ["Force"] : []), ...(r.dex > 1 ? ["Dextérité"] : []), ...r.good.map(s => SKILL[s] || s)])],
    ["Apprend mal", r => list([...(r.str < 1 ? ["Force"] : []), ...(r.dex < 1 ? ["Dextérité"] : []), ...r.bad.map(s => SKILL[s] || s)])],
    ["Ne porte pas", r => list(r.no.map(n => ({ hats: "chapeau", shirts: "chemise", shoes: "chaussures" }[n])))],
  ] },
  weapons: { group: ["Toutes les classes", r => WEAPON[r.class]], sort: 0, cols: [
    ["Arme", r => name(r), r => r.fr],
    ["Classe", r => WEAPON[r.class], r => WEAPON[r.class]],
    ["Tranchant", r => nf.format(r.cut), r => r.cut],
    ["Contondant", r => nf.format(r.blunt), r => r.blunt],
    ["Allonge", r => r.reach, r => r.reach],
    ["Perce l'armure", r => plus(Math.round(r.pen * 100), " %"), r => r.pen],
    ["Attaque", r => plus(r.atk), r => r.atk],
    ["Défense", r => plus(r.dfn), r => r.dfn],
    ["Intérieur", r => plus(r.indoor), r => r.indoor],
    ["Contre", r => [["animal", "bêtes"], ["robot", "robots"], ["human", "humains"]].filter(([k]) => r[k] !== 1).map(([k, n]) => `${n} ${mult(r[k])}`).join("<br>")],
  ] },
  crossbows: { cols: [
    ["Arbalète", r => name(r), r => r.fr],
    ["Dégâts", r => `${r.dmgMin} à ${r.dmgMax}`, r => r.dmgMax],
    ["Portée (m)", r => `${Math.round(r.range / 10)} à ${Math.round(r.rangeMax / 10)}`, r => r.rangeMax],
    ["Recharge (s)", r => `${nf.format(r.reloadSlow)} à ${nf.format(r.reloadFast)}`, r => r.reloadFast],
    ["Précision parfaite à", r => r.skill, r => r.skill],
  ] },
  armour: { group: ["Tous les emplacements", r => SLOT[r.slot]], group2: ["Toutes les météos", r => r.protects.map(p => WEATHER[p])], cols: [
    ["Armure", r => name(r), r => r.fr],
    ["Porté", r => `${SLOT[r.slot]}<small>${WEIGHT[r.class]}</small>`, r => SLOT[r.slot]],
    ["Tête", r => r.cover[0] ? r.cover[0] + " %" : "", r => r.cover[0]],
    ["Poitrine", r => r.cover[1] ? r.cover[1] + " %" : "", r => r.cover[1]],
    ["Ventre", r => r.cover[2] ? r.cover[2] + " %" : "", r => r.cover[2]],
    ["Bras", r => r.cover[3] ? r.cover[3] + " %" : "", r => r.cover[3]],
    ["Jambes", r => r.cover[4] ? r.cover[4] + " %" : "", r => r.cover[4]],
    ["Effets", r => [["dodge", "Esquive"], ["stealth", "Furtivité"], ["dex", "Dextérité"], ["run", "Course"], ["speed", "Vitesse de combat"], ["ranged", "Tir"]].filter(([k]) => r[k] !== 1).map(([k, n]) => `${n} ${mult(r[k])}`).concat([["atk", "Attaque"], ["dfn", "Défense"], ["unarmed", "Mains nues"]].filter(([k]) => r[k]).map(([k, n]) => `${n} ${plus(r[k])}`)).join("<br>"), r => r.dodge * r.stealth * r.dex * r.run * r.speed],
    ["Protège de", r => r.weather && r.protects.length ? list(r.protects.map(p => WEATHER[p])) + ` <small>${pct(r.weather)}</small>` : "", r => r.weather],
  ] },
  limbs: { cols: [
    ["Prothèse", r => name(r), r => r.fr],
    ["PV", r => `${r.hp[0]} à ${r.hp[1]}`, r => r.hp[1]],
    ["De la pire à la meilleure qualité", r => Object.entries(r.stats).map(([k, v]) => `${LIMB[k]} ${pct(v[0])} à <span class="${v[1] > 1 ? "up" : v[1] < 1 ? "down" : ""}">${pct(v[1])}</span>`).join("<br>")],
  ] },
  food: { sort: 1, desc: true, cols: [
    ["Plat", r => name(r), r => r.fr],
    ["Nourrit", r => r.feeds, r => r.feeds],
    ["Ingrédients", r => r.from.length ? r.from.map(([n, q]) => `${nf.format(q)} ${esc(n)}`).join(", ") : "ne se cuisine pas"],
  ] },
  research: { group: ["Tous les niveaux", r => "Niveau " + r.level], cols: [
    ["Recherche", r => name(r), r => r.fr],
    ["Niveau", r => r.level, r => r.level],
    ["Coût", r => r.cost.map(([n, q]) => `${q} ${esc(n)}`).join(", ") || (r.blueprint ? "plan à trouver" : "gratuit")],
    ["Durée", r => r.hours + " h", r => r.hours],
    ["Il faut avant", r => list(r.needs)],
  ] },
};
function table(el) {
  const key = el.dataset.table, t = TABLES[key], rows = D[key];
  const st = { q: "", g: "", g2: "", sort: t.sort ?? -1, desc: !!t.desc };
  const options = (f, first) => `<option value="">${first}</option>` + [...new Set(rows.flatMap(f))].filter(Boolean).sort((a, b) => a.localeCompare(b, "fr")).map(o => `<option>${esc(o)}</option>`).join("");
  el.innerHTML = `${rows.length > 12 ? `<div class="tools"><input type="search" id="f-${key}" placeholder="Filtrer par nom" aria-label="Filtrer par nom">
    ${t.group ? `<select id="g-${key}" aria-label="${t.group[0]}">${options(t.group[1], t.group[0])}</select>` : ""}
    ${t.group2 ? `<select id="h-${key}" aria-label="${t.group2[0]}">${options(t.group2[1], t.group2[0])}</select>` : ""}<output></output></div>` : ""}
    <div class="scroll"><table class="stack"><thead><tr>${t.cols.map((c, i) => `<th scope="col" data-i="${i}">${c[2] ? `<button type="button">${c[0]}</button>` : c[0]}</th>`).join("")}</tr></thead><tbody></tbody></table></div>`;
  const draw = () => {
    let out = rows.filter(r => (!st.q || plain([r.fr, r.en, r.old].join(" ")).includes(plain(st.q))) && (!st.g || t.group[1](r) === st.g) && (!st.g2 || t.group2[1](r).includes(st.g2)));
    if (st.sort >= 0) {
      const f = t.cols[st.sort][2];
      out = [...out].sort((a, b) => { const x = f(a), y = f(b); return (typeof x === "string" ? x.localeCompare(y, "fr") : x - y) * (st.desc ? -1 : 1); });
    }
    $("tbody", el).innerHTML = out.map(r => `<tr id="${key}-${slug(r.en)}">${t.cols.map((c, i) => `<td data-l="${i ? c[0] : ""}">${c[1](r)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${t.cols.length}">Rien ne correspond. Efface un filtre.</td></tr>`;
    for (const th of $$("th", el)) +th.dataset.i === st.sort ? th.setAttribute("aria-sort", st.desc ? "descending" : "ascending") : th.removeAttribute("aria-sort");
    const o = $("output", el); if (o) o.textContent = `${out.length} sur ${rows.length}`;
  };
  el.addEventListener("click", e => {
    const th = e.target.closest("th button")?.parentNode; if (!th) return;
    const i = +th.dataset.i, text = typeof t.cols[i][2](rows[0]) === "string";
    if (st.sort === i) st.desc = !st.desc; else { st.sort = i; st.desc = !text; }
    draw();
  });
  el.addEventListener("input", e => { if (e.target.type === "search") st.q = e.target.value; else if (e.target.id[0] === "g") st.g = e.target.value; else st.g2 = e.target.value; draw(); });
  el.reset = () => { Object.assign(st, { q: "", g: "", g2: "" }); for (const f of $$(".tools input,.tools select", el)) f.value = ""; draw(); };
  draw();
}

// --- figures inside the chapters ---------------------------------------------
const region = en => { const r = D.regions.find(r => r.en === en); return r ? `<a href="#region-${slug(r.en)}">${esc(r.fr)}</a>` : ""; };
const simple = (head, rows) => `<table${head.length > 2 ? ' class="stack"' : ""}><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${i ? head[i] : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const place = en => { const t = D.towns.find(t => t.en === en); return t ? `<a href="#region-${slug(t.region)}">${esc(t.fr)}</a>${t.fr !== t.en ? ` (${esc(t.en)})` : ""}` : esc(en); };
const WIDGET = {
  starts() {
    const word = { "Default": "Normal", "Normal": "Normal", "Easy": "Facile", "Harder": "Plus dur", "Hard": "Dur", "Very Hard": "Très dur", "Dodgy": "Risqué", "Easy/Hard combination": "Facile puis dur" };
    const order = ["Wanderer", "Nobodies", "The Wandering Trader", "Guy with a dog", "Empire Citizen", "Holy Nation Citizen", "Son of a Captain", "The Freedom Seekers", "The Holy Sword", "The Hive Exile", "The Cannibal Hunters", "The Slaves", "Rock Bottom"];
    return simple(["Départ", "Effectif", "Cats", "Difficulté", "Lieu"], order.map(n => D.starts.find(s => s.en === n)).map(s => [name(s), s.people + (s.pets ? " + 1 bête" : ""), nf.format(s.money), word[s.difficulty] || s.difficulty, s.towns.map(esc).join(" ou ") || "En plein désert"]));
  },
  keys: () => simple(["Touche", "Effet"], [["<kbd>Espace</kbd>", "Pause"], ["<kbd>F2</kbd> <kbd>F3</kbd> <kbd>F4</kbd>", "Vitesse normale, rapide, très rapide"], ["<kbd>F5</kbd> <kbd>F9</kbd>", "Sauvegarde et chargement rapides"], ["<kbd>M</kbd> <kbd>I</kbd> <kbd>C</kbd>", "Carte, inventaire, compétences"], ["<kbd>B</kbd> <kbd>T</kbd>", "Construire, rechercher"], ["<kbd>Alt</kbd>", "Montre les enseignes et les objets à prendre"], ["<kbd>1</kbd> à <kbd>0</kbd>", "Choisir un personnage, deux fois pour le suivre"], ["<kbd>Tab</kbd>", "Changer d'escouade"], ["<kbd>R</kbd>", "Tout arrêter"]]),
  body: () => `<div class="life">
    <label for="tough">Robustesse : <span id="tough-v">10</span></label><input type="range" id="tough" min="0" max="100" value="10">
    <label for="hp">PV de la tête, de la poitrine ou du ventre : <span id="hp-v">−12</span></label><input type="range" id="hp" min="-100" max="100" value="-12">
    <div class="scale" aria-hidden="true"><span class="a" style="width:2%"></span><span class="b"></span><span class="c"></span><span class="d" style="flex:1"></span><i></i><small style="left:0;transform:none">−100</small><small style="left:50%">0</small><small style="left:100%;transform:translateX(-100%)">100</small></div>
    <output for="tough hp"></output><p></p></div>`,
  food() { const top = D.food.filter(f => f.feeds >= 30), max = 250; return top.map(f => `<div class="hb"><span>${esc(f.fr)}</span><u style="--w:${f.feeds / max * 100}%"></u><b>${f.feeds}</b></div>`).join(""); },
  stances: () => simple(["Posture", "Pavé num.", "Effet"], [["<b>Blocage</b>", "<kbd>0</kbd>", "N'attaque plus, +20 en Défense. Pour tenir le temps que les autres arrivent."], ["<b>Tenir</b>", "<kbd>1</kbd>", "Ne poursuit pas. Pour garder une porte."], ["<b>Passif</b>", "<kbd>2</kbd>", "N'engage personne. Pour le médecin et le porteur."], ["<b>À distance</b>", "<kbd>3</kbd>", "Reste à l'arbalète."], ["<b>Furtif</b>", "<kbd>4</kbd>", "Accroupi. Nécessaire pour voler et assommer."], ["<b>Provoquer</b>", "<kbd>5</kbd>", "Attire les coups. Pour le mieux protégé."], ["<b>Soigner</b>", "<kbd>7</kbd>", "Bande les blessés de l'escouade."], ["<b>Secourir</b>", "<kbd>8</kbd>", "Porte les inconscients jusqu'à un lit."]]),
  classes() {
    const text = { katana: ["Rapides et légers, jusqu'à +6 en Attaque.", "Mauvais contre l'armure, et contre les robots."], sabre: ["Le choix défensif : jusqu'à +8 en Défense.", "Rien de grave. Bon premier choix."], hacker: ["Percent l'armure et cassent les robots.", "Peu précis contre les bêtes."], blunt: ["Marchent sur tout ce qui est en métal.", "Font peu saigner, sauf les pointes."], heavy: ["Énormes dégâts, la plus grande allonge.", "Beaucoup de Force requise, −4 à −6 en intérieur."], polearm: ["+4 à +8 en Attaque, très bonnes contre les bêtes.", "Les pires en intérieur : −4 à −8."] };
    return simple(["Classe", "Pour", "Contre", "Exemples"], Object.keys(text).map(k => [`<b>${WEAPON[k]}</b>`, ...text[k], D.weapons.filter(w => w.class === k).slice(0, 3).map(w => esc(w.fr)).join(", ")]));
  },
  recruits: () => simple(["Qui", "Race", "Où", "Pourquoi"], [
    ["<b>Hobbs</b>", "Vert-Landais", `${place("The Hub")}, relais, ${place("World's End")}`, "Le plus proche du départ"],
    ["<b>Ruka</b>", "Shek", `${place("Squin")}, ${place("Admag")}, ${place("Last Stand")}`, "Une vraie combattante"],
    ["<b>Beep</b>", "Ouvrier de la Ruche", place("Mongrel"), "Parce que c'est Beep"],
    ["<b>Crumblejon</b>", "Vert-Landais", place("Mongrel"), "Déjà fort, pour les armes lourdes"],
    ["<b>Shryke</b>", "Brûlandaise", place("Mongrel"), "Compétences vers 10 partout"],
    ["<b>Bo</b>", "Brûlandaise", place("Black Scratch"), "Voleuse et assassin déjà formée"],
    ["<b>Burn</b>", "Squelette", place("Burn's Tower"), "Un Squelette garanti"],
    ["<b>Miu</b>", "Vert-Landaise", `${place("Mud Town")}, ${place("Shark")}`, "Au cœur du Marécage"],
    ["<b>Sadneil</b>", "Squelette", place("Black Desert City"), "Loin, en zone acide"],
  ].map(r => { const f = D.races.find(x => x.en === "Scorchlander").fr; r[1] = r[1].replace("Brûlandaise", f); return r; })),
  roles: () => simple(["Poste", "Compétence", "Race qui apprend le plus vite"], [["Mineur, ouvrier", 3], ["Fermier", 12], ["Chercheur", 4], ["Médecin", 9], ["Forgeron", 8], ["Bâtisseur", 5], ["Combattant", 2], ["Tourelles", 11], ["Voleur", 10]].map(([n, s]) => [`<b>${n}</b>`, SKILL[s], D.races.filter(r => r.good.includes(s)).map(r => esc(r.fr)).join(", ") || "toutes pareilles"])),
  jobs: () => simple(["Tu veux", "Tâches, dans l'ordre"], [["<b>Du cuivre sans y penser</b>", "Stockage de cuivre, puis filon de cuivre"], ["<b>Une base qui se soigne</b>", "Soigner, puis Secourir, puis son métier"], ["<b>De la viande et des peaux</b>", "Maj + clic sur une bête morte à dépouiller"], ["<b>Un forgeron qui ne s'arrête pas</b>", "Établi, puis stockage de fer, puis Ingénieur"], ["<b>Une porte gardée</b>", "Arbalète sur pied, avec À distance activé"]]),
  tech: () => simple(["Banc", "Coût du passage", "Durée"], ["Small House", "Tech Level 2", "Tech Level 3", "Tech Level 4", "Tech Level 5", "Tech Level 6"].map(n => D.research.find(r => r.en === n)).map(r => [`<b>${esc(r.fr)}</b>`, r.cost.map(([a, q]) => `${q} × ${esc(a)}`).join(", "), r.hours + " h"])),
  dangers: () => [1, 2, 3, 4].map(i => `<div class="cls"><span class="tag d${i}">${DANGER[i].name}</span><p>${DANGER[i].note}</p><ul class="chips">${D.regions.filter(r => level(r) === i).sort((a, b) => a.danger - b.danger).map(r => `<li>${region(r.en)}</li>`).join("")}</ul></div>`).join(""),
  factions: () => simple(["Faction", "Te laisse entrer", "À savoir"], [
    ["<b>La Nation Sacrée</b><small>The Holy Nation</small>", "Les humains. Chasse les Squelettes, la Ruche et ceux qui portent une prothèse.", "Terres fertiles et calmes, si on accepte le jour de prière."],
    ["<b>Cités Unies</b><small>United Cities</small>", "Tout le monde, tant qu'on paie.", "Bonnes boutiques. Impôts, nobles intouchables, esclavage légal ; avoir faim y est presque un crime."],
    ["<b>Royaume Shek</b><small>Shek Kingdom</small>", "Tout le monde.", "Respecte ceux qui se battent. Le meilleur voisin pour débuter."],
    ["<b>Ruche de l'Ouest</b><small>Western Hive</small>", "Tout le monde.", "Ne fait la guerre à personne. Prothèses bon marché."],
    ["<b>Chasseurs de Tech</b><small>Tech Hunters</small>", "Tout le monde.", "Tiennent les relais. Cartes et livres de recherche."],
    ["<b>Vendeurs d'Esclaves</b><small>Slave Traders</small>", "Ceux qui ont l'air forts.", "Ramassent les blessés au bord des routes. Amis des Cités Unies."],
    ["<b>Voleurs Shinobi</b><small>Shinobi Thieves</small>", "Ceux qui paient 10 000 cats.", "Lits, receleur, entraînement. Ne fâche personne."],
  ]),
  grades: () => D.grades.filter(g => g.by.includes("Homemade") || g.en === "Meitou").map(g => `<div class="grade"><span>${esc(g.fr)}</span><u style="--w:${g.level}%"></u></div>`).join(""),
};
function wireBody(el) {
  const t = $("#tough", el), h = $("#hp", el), s = $(".scale", el);
  const go = () => {
    const ko = -10 - .75 * t.value, hp = +h.value;
    $("#tough-v", el).textContent = t.value;
    $("#hp-v", el).textContent = String(hp).replace("-", "−");
    $(".b", s).style.width = (ko + 100) / 2 - 2 + "%";
    $(".c", s).style.width = -ko / 2 + "%";
    $("i", s).style.left = (hp + 100) / 2 + "%";
    const [a, b] = hp <= -99 ? ["Mort.", "Rien à faire."] : hp < ko ? ["Coma.", "Il ne se relèvera pas avant d'être remonté au-dessus de 0. Il faut quelqu'un pour le soigner et le porter au lit."] : hp < 0 ? ["À terre, mais peut se relever.", "Il fait le mort tant que l'ennemi est là. Un ordre de déplacement le force à se lever, et la Robustesse adore ça."] : hp < 50 ? ["Debout, blessé.", "Il se bat moins bien. Bande-le, puis au lit."] : ["Debout.", "Tout va bien."];
    $("output", el).textContent = a; $(".life p", el).textContent = b;
  };
  el.addEventListener("input", go); go();
}

// --- search ------------------------------------------------------------------
function search() {
  const q = $("#q"), hits = $("#hits"), all = [];
  const add = (r, type, go) => all.push({ fr: r.fr, en: r.en, key: plain([r.fr, r.en, r.old || ""].join(" ")), type, go });
  const row = (view, key) => r => () => { location.hash = view; $(`[data-table=${key}]`).reset?.(); setTimeout(() => { const tr = document.getElementById(`${key}-${slug(r.en)}`); if (!tr) return; tr.classList.add("hit"); tr.scrollIntoView({ block: "center" }); }, 30); };
  for (const r of D.regions) add(r, "Région", () => { location.hash = "region-" + slug(r.en); });
  const seen = new Set();
  for (const t of D.towns) { if (seen.has(t.en)) continue; seen.add(t.en); add(t, KIND[t.kind], () => { location.hash = "carte"; setTimeout(() => map.openTown(t), 30); }); }
  for (const [view, key, type] of [["armes", "weapons", "Arme"], ["armes", "crossbows", "Arbalète"], ["armures", "armour", "Armure"], ["protheses", "limbs", "Prothèse"], ["nourriture", "food", "Plat"], ["recherches", "research", "Recherche"], ["races", "races", "Race"]])
    for (const r of D[key]) add(r, type, row(view, key)(r));
  const foes = new Map();
  for (const r of D.regions) for (const m of [...r.met, ...r.nests]) if (!foes.has(m.en)) foes.set(m.en, { m, r }); else if (m.share > foes.get(m.en).m.share) foes.set(m.en, { m, r });
  for (const { m, r } of foes.values()) add(m, "Se croise : " + r.fr, () => { location.hash = "region-" + slug(r.en); });
  for (const a of $$(".index ol a")) add({ fr: a.textContent, en: "" }, "Chapitre", () => { location.hash = a.hash; });
  let found = [], at = 0;
  const draw = () => {
    const words = plain(q.value.trim()).split(/\s+/).filter(Boolean);
    hits.hidden = !words.length;
    found = words.length ? all.filter(x => words.every(w => x.key.includes(w))).sort((a, b) => b.key.startsWith(words[0]) - a.key.startsWith(words[0]) || a.fr.length - b.fr.length).slice(0, 12) : [];
    at = 0;
    hits.innerHTML = found.map((x, i) => `<a href="#" role="option" data-i="${i}" class="${i ? "" : "on"}">${esc(x.fr)}${x.en && x.en !== x.fr ? ` (${esc(x.en)})` : ""}<span>${esc(x.type)}</span></a>`).join("") || "<p>Rien trouvé. Essaie le nom anglais.</p>";
  };
  const open = i => { const x = found[i]; if (!x) return; hits.hidden = true; q.value = ""; q.blur(); for (const e of $$(".hit")) e.classList.remove("hit"); x.go(); };
  q.addEventListener("input", draw);
  q.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); at = (at + (e.key === "ArrowDown" ? 1 : -1) + found.length) % (found.length || 1); $$("a", hits).forEach((a, i) => { a.classList.toggle("on", i === at); if (i === at) a.scrollIntoView({ block: "nearest" }); }); }
    if (e.key === "Escape") { q.value = ""; hits.hidden = true; }
  });
  $(".find").addEventListener("submit", e => { e.preventDefault(); open(at); });
  hits.addEventListener("click", e => { const a = e.target.closest("a"); if (a) { e.preventDefault(); open(+a.dataset.i); } });
  document.addEventListener("click", e => { if (!e.target.closest(".find")) hits.hidden = true; });
}

addEventListener("hashchange", show);
show();
fetch("data.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
  D = data;
  map = makeMap();
  for (const el of $$("[data-table]")) table(el);
  for (const el of $$("[data-widget]")) { el.innerHTML = WIDGET[el.dataset.widget](); if (el.dataset.widget === "body") wireBody(el); }
  search();
  show();
  addEventListener("resize", () => map.redraw());
}).catch(() => {
  for (const s of $$("[data-map]")) s.innerHTML = "<p>La carte et les tableaux n'ont pas pu se charger. Recharge la page. En local, lance <code>python -m http.server</code> dans <code>docs/</code>.</p>";
});
}

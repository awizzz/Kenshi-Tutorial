"""Reader for Kenshi's FCS data files (.base, .mod, .level, .translation)."""
import struct


class _Reader:
    def __init__(self, data):
        self.data, self.pos = data, 0

    def _unpack(self, fmt, size):
        value = struct.unpack_from(fmt, self.data, self.pos)
        self.pos += size
        return value

    def int(self):
        return self._unpack("<i", 4)[0]

    def floats(self, n):
        return self._unpack(f"<{n}f", 4 * n)

    def bool(self):
        return bool(self._unpack("<B", 1)[0])

    def str(self):
        size = self.int()
        if not 0 <= size < 4_000_000:
            raise ValueError(f"bad string length {size} at {self.pos}")
        raw = self.data[self.pos:self.pos + size]
        self.pos += size
        return raw.decode("utf8", "replace")


def load(path):
    """Return the list of records stored in one file."""
    with open(path, "rb") as f:
        r = _Reader(f.read())
    kind = r.int()
    if kind == 16:
        r.int()
        for _ in range(4):
            r.str()
    elif kind == 17:
        header = r.int()
        r.pos += header
    elif kind != 15:
        raise ValueError(f"unknown file type {kind}: {path}")
    r.int()

    records = []
    for _ in range(r.int()):
        r.int()
        rec = {"type": r.int(), "id": r.int(), "name": r.str(), "sid": r.str()}
        r.int()
        fields = {}
        readers = (
            r.bool, lambda: r.floats(1)[0], r.int,
            lambda: r.floats(3), lambda: r.floats(4), r.str, r.str,
        )
        for read in readers:
            for _ in range(r.int()):
                key = r.str()
                fields[key] = read()
        refs = {}
        for _ in range(r.int()):
            group = refs.setdefault(r.str(), {})
            for _ in range(r.int()):
                key = r.str()
                group[key] = (r.int(), r.int(), r.int())
        instances = []
        for _ in range(r.int()):
            iid, target, where = r.str(), r.str(), r.floats(7)
            states = [r.str() for _ in range(r.int())]
            instances.append((iid, target, where, states))
        rec.update(fields=fields, refs=refs, instances=instances)
        records.append(rec)
    return records


DELETED = 2147483647


def merge(paths):
    """Stack files the way the game does: later files override earlier ones."""
    world = {}
    for path in paths:
        for rec in load(path):
            old = world.get(rec["sid"])
            if old is None:
                world[rec["sid"]] = rec
                continue
            old["name"] = rec["name"] or old["name"]
            old["fields"].update(rec["fields"])
            old["instances"] += rec["instances"]
            for group, items in rec["refs"].items():
                target = old["refs"].setdefault(group, {})
                for key, value in items.items():
                    if value[0] == value[1] == DELETED:
                        target.pop(key, None)
                    else:
                        target[key] = value
    return {k: v for k, v in world.items() if not v["fields"].get("REMOVED")}

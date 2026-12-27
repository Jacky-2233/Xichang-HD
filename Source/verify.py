"""Check the files under GameData/XichangHD. Uses only the Python standard library."""
from pathlib import Path, PurePosixPath
import hashlib
import sys


def digest(path):
    sha = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1 << 20), b""):
            sha.update(chunk)
    return sha.hexdigest()


def check(root, listing):
    folder = root / "GameData" / "XichangHD"
    names = set()
    problems = []
    for line in listing.read_text(encoding="ascii").splitlines():
        wanted, name = line.split("  ", 1)
        path = PurePosixPath(name)
        if not name.startswith("GameData/"):
            continue
        if len(path.parts) != 3 or path.parts[1] != "XichangHD" or path.name in (".", "..") or "\\" in path.name:
            raise ValueError("Invalid package path")
        if path.name in names:
            raise ValueError("Duplicate file")
        target = folder / path.name
        if not target.is_file():
            problems.append("Missing " + name)
        elif digest(target) != wanted:
            problems.append("Modified " + name)
        names.add(path.name)
    if len(names) != 49:
        raise ValueError("Expected a manifest for Xichang HD 8.2.1")
    if folder.is_dir():
        for path in sorted(folder.rglob("*")):
            if path.is_file() and path.relative_to(folder).as_posix() not in names:
                problems.append("Extra " + str(path.relative_to(root)))
    for issue in problems:
        print(issue)
    print(f"Checked {len(names)} release files. Found {len(problems)} differences.")
    return int(bool(problems))


if __name__ == "__main__":
    base = Path(__file__).resolve().parent.parent
    raise SystemExit(check(Path(sys.argv[1]) if len(sys.argv) > 1 else base, base / "SHA256SUMS.txt"))

"""Import a local CP8 checkpoint into the isolated preview data directory."""
import argparse
import json
import zipfile
from pathlib import Path

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("checkpoint", type=Path)
    args = parser.parse_args()
    with zipfile.ZipFile(args.checkpoint) as archive:
        if archive.testzip() is not None:
            raise ValueError("Corrupt archive")
        curriculum = json.loads(archive.read("data/curriculum.reconstructed.json"))
        manifest = json.loads(archive.read("data/site_manifest.json"))
        chapters = curriculum["chapters"]
        ids = {c["id"] for c in chapters}
        if len(ids) != len(chapters):
            raise ValueError("Duplicate IDs")
        for c in chapters:
            if not set(c["prerequisites"]) <= ids:
                raise ValueError("Unknown prerequisite")
        for c in manifest["chapters"]:
            if c["id"] not in ids or c["published"] is not False or c["independently_reviewed"] is not False:
                raise ValueError("Invalid draft manifest")
            archive.getinfo(c["path"])
        target = Path(__file__).resolve().parent / "data"
        target.mkdir(exist_ok=True)
        fields = ("id", "title", "domain", "level", "hours", "prerequisites")
        catalogue = {"provenance": "CP8 reconstructed curriculum", "chapters": [{k:c[k] for k in fields} for c in chapters]}
        (target / "catalogue.json").write_text(json.dumps(catalogue, ensure_ascii=False), encoding="utf-8")
        (target / "site_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
        print(f"Imported {len(chapters)} planned chapters and {len(manifest['chapters'])} draft records")

if __name__ == "__main__":
    main()

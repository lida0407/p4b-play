"""Rebuild Map Hunt from local assets. The release includes everything for offline play."""
import base64
import csv
from functools import lru_cache
from hosted import build_web
import json
import re
from pathlib import Path
import subprocess

HERE = Path(__file__).resolve().parent
SRC = HERE / "src"
OUT = HERE / "dist"
OUT.mkdir(exist_ok=True)
def source(name):
    return (SRC / name).read_text(encoding="utf-8")

def insert(text, marker, value):
    if text.count(marker) != 1:
        raise ValueError(f"Expected a single {marker} in the template")
    return text.replace(marker, value)

@lru_cache(maxsize=1)
def published_audio():
    # In a repository checkout the original MP3s already live in the Pages
    # packs. Resolve by Polish text, so pack order and repeated lines do not matter.
    media = HERE.parent.parent / "town-media"
    clips = {}
    for pack in sorted(media.glob("*.json")):
        for text, pair in json.loads(pack.read_text(encoding="utf-8")).items():
            if text not in manifest:
                continue
            for name, uri in zip(manifest[text]["files"], pair):
                header, payload = uri.split(",", 1)
                if header != "data:audio/mpeg;base64":
                    raise ValueError(f"Invalid audio in {pack.name} for {text}")
                clips[name] = base64.b64decode(payload, validate=True)
    return clips

def audio_bytes(filename):
    local = HERE / "audio" / filename
    if local.is_file():
        return local.read_bytes()
    packed = published_audio()
    if filename not in packed:
        raise FileNotFoundError(f"Missing {filename}. Use the full repository or the MapHunt-source.zip release.")
    return packed[filename]

def clip(filename):
    data = audio_bytes(filename)
    if len(data) < 1600:
        raise ValueError(filename)
    return "data:audio/mpeg;base64," + base64.b64encode(data).decode("ascii")

course = json.loads(subprocess.check_output(["node","course.cjs"], cwd=HERE))
assert len(course["words"]) == 500
manifest = json.loads((HERE / "audio/manifest.json").read_text())
recordings = {text: [clip(f) for f in manifest[text]["files"]] for text in course["prompts"]}
assert all(len(pair) == 2 and len(pair[0]) < len(pair[1]) for pair in recordings.values())
scripts = ["pictures","words","actions","descriptions","time-lessons","mini-lessons","story-lessons","cases","dispatch","recipes","course","progress","speech","clocks","illustrations","description-art","motion","time","mini-art","mini","stories","shift-art","shifts","word-notes","dictionary","word-forms","glossary","look","journey","menus"]
js = "\n".join(source(f + ".js") for f in scripts)
js = insert(js, "__CLIPS__", json.dumps(recordings, ensure_ascii=False, separators=(",",":")))
town = insert(source("base.html"), "/* MAP_STYLES */", source("journey.css") + "\n" + source("descriptions.css") + "\n" + source("time.css") + "\n" + source("mini.css") + "\n" + source("stories.css") + "\n" + source("shifts.css") + "\n" + source("phone.css") + "\n" + source("glossary.css"))
town = insert(town, "/* MAP_SCRIPT */", js)
revision = build_web(OUT, source, insert, course, recordings, town)
dashboard = insert(source("dashboard.html"), "__REVISION__", revision)
for name, text in [("town",town), ("index",dashboard)]:
    assert not any(term in text for term in ("/Users/", "file:///", "github_pat_", "@gmail.com", "PRIVATE KEY", "__CLIPS__"))
    (OUT / f"{name}.html").write_text(text, encoding="utf-8")
    print(name, len(text.encode()), "bytes")
standalone = insert(town, 'switch(location.hash.slice(1))', 'switch(location.hash.slice(1) || "map")')
(OUT / "MapHunt.html").write_text(standalone, encoding="utf-8")
with (OUT / "MapHunt-500.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Polish", "English", "First stage"])
    for w in course["words"]:
        table.writerow([w["pl"], w["en"], w["index"]+1])
# One row per spelling. Keep accents, collapse case and ignore punctuation and playback speed.
forms = {}
for number, lines in enumerate(course["speechByStage"], 1):
    for line in lines:
        for form in re.findall(r"[^\W\d_]+", line.casefold()):
            forms.setdefault(form, {}).setdefault(number, line)
tracked = {word["pl"].casefold() for word in course["words"]}
with (OUT / "MapHunt-word-coverage.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Polish form", "First stage", "Heard in 121–150", "Exact match in Words",
                    "Example in Polish", "Stages with this form"])
    for form, appearances in sorted(forms.items(), key=lambda row: (min(row[1]), row[0])):
        first = min(appearances)
        table.writerow([form, first, "Yes" if max(appearances) >= 121 else "No",
                        "Yes" if form in tracked else "No", appearances[first],
                        ", ".join(map(str, appearances))])

with (OUT / "MapHunt-actions.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage", "Topic", "Clue", "Infinitive", "Polish", "English"])
    for a in course["actions"]:
        table.writerow([a[k] for k in ("stage", "title", "clue", "verb", "pl", "en")])
with (OUT / "MapHunt-descriptions.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage", "Topic", "Clue", "Adjectives", "Noun gender", "Listen", "Answer", "English"])
    for a in course["descriptions"]:
        table.writerow([a[k] for k in ("stage", "title", "clue", "adjectives", "gender", "prompt", "pl", "en")])
with (OUT / "MapHunt-time.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage", "Topic", "Clue", "Polish", "English", "Time", "Explanation"])
    for a in course["times"]:
        table.writerow([a[k] for k in ("stage", "title", "clue", "pl", "en", "time", "why")])
with (OUT / "MapHunt-mini-games.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage", "Game", "Topic", "Clue", "Polish", "English", "Solution", "Explanation"])
    for a in course["minis"]:
        table.writerow([a[k] for k in ("stage", "game", "title", "clue", "pl", "en", "solution", "why")])
with (OUT / "MapHunt-stories.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage", "Mission", "Speaker", "Turn", "Choice made", "Goal", "Polish", "English",
                    "Reply A", "A in English", "Reply B", "B in English", "Accepted", "Retry", "Retry in English", "Explanation"])
    for row in course["stories"]:
        table.writerow([row[k] for k in ("stage","title","friend","turn","branch","goal","pl","en",
                                         "a","ae","b","be","valid","retry","help","why")])
with (OUT / "MapHunt-missions.csv").open("w", encoding="utf-8-sig", newline="") as out:
    table = csv.writer(out)
    table.writerow(["Stage","Game","Title","Round","Polish","English","Second clue","Second clue in English","Solution","Explanation"])
    for row in course["missions"]:
        table.writerow([row[k] for k in ("stage","game","title","clue","pl","en","more","translation","answer","why")])
print(revision, course["stages"], "stages,", course["clueCount"], "clues,", len(recordings), "spoken texts")
examples = ["łóżko", "Co stoi między krzesłem a szafką nocną?", "siedzenie", "pociąg",
            "Jest wpół do dziewiątej rano."]
(OUT / "MapHunt-Polish.mp3").write_bytes(b"".join(
    audio_bytes(f) for line in examples if line in manifest
    for f in manifest[line]["files"]))

# The market story demonstrates the language change after choosing pears.
market = [row for row in course["stories"] if row["stage"] == 113 and row["branch"] != "Apples"]
market_lines = [line for row in market for line in (row["pl"], row["b"] if row["valid"] == "Both" else row["a"])]
(OUT / "MapHunt-Town-Stories.mp3").write_bytes(b"".join(
    audio_bytes(manifest[text]["files"][pace])
    for pace in (0, 1) for text in market_lines))

# Short samples from each new game. Play each clue at both speeds.
sample_missions = [row for row in course["missions"] if row["stage"] in (121, 135, 141) and row["clue"] == 1]
(OUT / "MapHunt-missions.mp3").write_bytes(b"".join(
    audio_bytes(manifest[text]["files"][pace])
    for row in sample_missions for text in [row["pl"], row["more"]] if text for pace in (0, 1)))

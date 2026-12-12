"""Prepare the three original Flow Music exports for the single-file game."""
import json
from pathlib import Path
import subprocess
import sys

names = {"city": "Morning Tram", "date": "Lanterns on the Vistula", "home": "Two Cups at Home"}
source = Path(sys.argv[1])
dest = Path(__file__).resolve().parents[1] / "music"
dest.mkdir(exist_ok=True)
for key, title in names.items():
    command = ["ffmpeg", "-hide_banner", "-nostdin", "-i", str(source / (title + ".mp3")), "-vn"]
    # Preserve the performance. Match perceived loudness and tame intersample peaks.
    base = "highpass=f=42,afade=t=in:d=0.025,loudnorm=I=-19:LRA=14:TP=-2"
    scan = subprocess.run(command + ["-af", base + ":print_format=json", "-f", "null", "-"],
                          check=True, stderr=subprocess.PIPE, text=True)
    stats = json.loads(scan.stderr[scan.stderr.rindex("{"):scan.stderr.rindex("}")+1])
    measured = "".join(":measured_" + k + "=" + stats["input_" + k] for k in ("i","tp","lra","thresh"))
    normalize = base + measured + ":offset=" + stats["target_offset"] + ":linear=true"
    subprocess.run(command + ["-af", normalize, "-map_metadata", "-1", "-c:a", "libmp3lame",
                               "-ar", "24000", "-ac", "2", "-b:a", "96k", "-loglevel", "error",
                               "-y", str(dest / (key + ".mp3"))], check=True)
    print(title, stats["input_i"], "LUFS before matching", flush=True)

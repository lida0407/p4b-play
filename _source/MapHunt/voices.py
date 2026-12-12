"""Render the final Polish prompts with the local Piper Gosia model, once per pace."""
import ctypes as c
import json
import os
from pathlib import Path
import subprocess
import sys
import unicodedata

import espeakng_loader
import numpy as np
import onnxruntime as ort

HERE = Path(__file__).resolve().parent
MODEL = Path(os.environ.get("GOSIA_MODEL", Path.home() / "Downloads/pl_PL-gosia-medium.onnx"))
config = json.loads(Path(str(MODEL) + ".json").read_text())
symbols = config["phoneme_id_map"]
assert config["audio"]["sample_rate"] == 22050
phonemizer = espeakng_loader.load_library()
if phonemizer.espeak_Initialize(2, 0, str(Path(espeakng_loader.get_data_path()).parent).encode(), 0) <= 0:
    raise RuntimeError("Cannot load phoneme data")
if phonemizer.espeak_SetVoiceByName(b"pl"):
    raise RuntimeError("Polish phonemes unavailable")
phonemizer.espeak_TextToPhonemes.restype = c.c_char_p
opts = ort.SessionOptions()
opts.intra_op_num_threads = 3
opts.inter_op_num_threads = 1
net = ort.InferenceSession(str(MODEL), opts, providers=["CPUExecutionProvider"])


def phonemes(text):
    buf = c.c_char_p(text.encode("utf8"))
    parts = []
    while buf.value:
        parts.append(phonemizer.espeak_TextToPhonemes(c.byref(buf), 1, 2).decode())
    ipa = unicodedata.normalize("NFD", " ".join(parts)).strip()
    # The Polish front end softens some hard dz and reads borrowed c as /ts/.
    if text in {"siedzenie", "Co jest nad siedzeniami?", "dzbanek", "pieniądze",
                "dzwonić", "Zadzwoń do mamy."}:
        ipa = ipa.replace("dʑ", "dz")
    if text.startswith("Sadzę "):
        ipa = ipa.replace("dʑ", "dz", 1)
    if text.endswith(" ser."):
        ipa = ipa.replace("sˈɛr", "sˈɛrr")
    # Keep the short preposition attached to its noun, with devoicing before f.
    if text.endswith(" w fotelu."):
        ipa = ipa.replace(" wˈɛ f", " ff")
    if text.endswith((" w morzu.", " w rzece.", " w lesie.")):
        ipa = ipa.replace(" w ", " v")
    if text.startswith("Nurkuję "):
        ipa = ipa.replace("nurk", "nˌurk")
    # Protect short consonants in the description phrases, particularly word-final r.
    if text.startswith("Różow"):
        ipa = ipa.replace("ruʒ", "rruʒ")
    if text.endswith(" sweter."):
        ipa = ipa.replace("ɛtɛr", "ɛtɛrr")
    if text in ("Mały kubek", "Duży kubek"):
        ipa = ipa.replace("ubɛk", "ubbɛk")
    if text == "Mokra koszulka":
        ipa = ipa.replace("ɔkra", "ɔkrra")
    # Keep the hard dz in budzę, /v/ before n and the pause between sentences.
    if text == "Jest pierwsza.":
        ipa = ipa.replace("ɛrʃ", "ɛrrʃ")
    if text.startswith("Budzę się "):
        ipa = ipa.replace("dʑ", "dz", 1)
    if text.endswith(" w nocy."):
        ipa = ipa.replace(" w ", " v")
    if text.startswith("Jest za pięć dziewiąta. "):
        ipa = ipa.replace("ɛɲdʑ dʑ", "ɛɲtɕ dʑ").replace(" fɕˈadam", ". fɕˈadam")
    if text.startswith("Jest za kwadrans ósma rano. "):
        ipa = ipa.replace(" jˈɛm", ". jˈɛm")
    # Map directions use voiced w before g, l and d. The w in w prawo
    # already comes through as /f/. Keep the hard dz of drodze.
    if text.startswith(("Idź ", "Najpierw ", "W lewo,", "W górę,", "W dół,", "Dwa pola w ", "Trzy pola w ")):
        ipa = (" " + ipa).replace(" w ", " v").strip()
    if text == "Idź w górę.":
        ipa = ipa.replace("ˈidʑ", "ˈitɕ")
    if text.startswith("Po drodze "):
        ipa = ipa.replace("dʑ", "dz", 1)
    # Town Stories. Keep the hard /dz/ in widzę, jedzenie and bardzo.
    # A written w before a voiced consonant should sound like /v/, not ł.
    if text.startswith(("Widzę ", "Nie zdradzaj ")):
        ipa = ipa.replace("dʑ", "dz", 1)
    if text.startswith(("W lodówce", "W misce ", "Co widzisz w górach", "Obejrzymy film w domu", "Szkoda siedzieć w domu")):
        ipa = (" " + ipa).replace(" w ", " v").strip().replace("jɛdʑ", "jɛdz")
    if text.startswith("Trzy ") and text.endswith(("jabłka.", "gruszki.", "za dużo.")):
        # Hold the fricative in trzy to distinguish it from czy.
        ipa = ipa.replace("tʃˈɨ", "tʃʃˈɨ", 1)
    if text.endswith("Gdzie go szukasz?"):
        ipa = ipa.replace(" ɡdʑ", ". ɡdʑ")
    if text.startswith("Tak! "):
        ipa = ipa.replace("tˈak ", "tˈak. ")
    if text in ("Czy Mela już wie?", "Tak, już wie."):
        ipa = ipa.replace("uʒ v", "uʃ v")
    changes = {
        "Który koc wolisz?": ("ɔdʑ", "ɔts"),
        "Chcesz coś zjeść czy coś wypić?": ("ɔʑ v", "ɔɕ v"),
        "Wodę z lodem czy bez lodu?": ("bˈɛs", "bˈɛz"),
        "Dziś jest bardzo gorąco.": ("rdʑ", "rdz"),
        "Każdy chce mieć własny kubek.": ("ɛdʑ v", "ɛtɕ v"),
        "Poproszę sernik.": ("rɲ", "r ɲ"),
        "Z czego robimy sernik?": ("rɲ", "r ɲ"),
        "Kupimy ją w księgarni.": ("f kɕ", "f kɕɕ"),
        "Kiedy jest piknik?": ("pˈikɲ", "pˈikɲɲ"),
        "W co zagramy?": ("aɡr", "aɡɡr"),
    }
    if text in changes:
        ipa = ipa.replace(*changes[text])
    # Separate the witness's statements and the two legs of a transfer.
    if text.startswith(("Jest w niej ", "Było w niej ", "Są w nim ", "Muszę być w bibliotece")):
        ipa = ipa.replace(" w ", " v")
    if text.startswith("Tu jest mleko."):
        ipa = ipa.replace(" ɡdʑ", ". ɡdʑ")
    if text.startswith("Jest za kwadrans dziewiąta. Czas"):
        ipa = ipa.replace(" tʃˈas", ". tʃˈas")
    if text.startswith("Na przesiadkę "):
        ipa = ipa.replace(" pˈɔtɛm", ". pˈɔtɛm")
    # The /dz/ of dzbanek stays hard. Give trz its full release in quantities
    # and grating instructions. Polish w sounds like /f/ before ś.
    if text.startswith("W środku "):
        ipa = ipa.replace("w ɕ", "fɕ", 1)
    if text.startswith(("Mam tam trzy ", "W środku są trzy ", "Niosę trzy ", "Zamówienie to trzy ")):
        ipa = ipa.replace("tʃˈɨ", "tʃʃˈɨ")
    if text.startswith("Muszę być w bibliotece"):
        ipa = ipa.replace("ɨdʑ", "ɨtɕ")
    if text in ("Wlej wodę do dzbanka.", "Podaj sok w dzbanku."):
        ipa = ipa.replace("dʑb", "dzb").replace(" w ", " v")
    if text.startswith(("Zetrzyj ", "Na koniec zetrzyj ")):
        ipa = ipa.replace("tʃɨj", "tʃʃˌɨj").replace("ɛdʑ z", "ɛdz z")
    if text in ("Umyj jabłko i gruszkę.", "Umyj pomidor.") or text.startswith("Najpierw umyj "):
        ipa = ipa.replace("umɨj", "umˌɨj")
    if text == "Zamieszaj herbatę łyżeczką.":
        ipa = ipa.replace("wɨʒ", "wˌɨʒ")
    if text == "Wymieszaj lemoniadę.":
        ipa = ipa.replace("lˌ", "l")
    if text == "Mam tam trzy jabłka.":
        ipa = ipa.replace("apka", "ap ka")
    if text == "Pokrusz ciastka.":
        ipa = ipa.replace("kruʃ", "krˌuʃ")
    if text == "popcorn":
        ipa = "pˈɔpkɔrn"
    if text[-1] in ".?!":
        ipa += text[-1]
    if not ipa or set(ipa) - symbols.keys():
        raise ValueError(f"{text} – unsupported phonemes {ipa}")
    return ipa


def render(ipa, length):
    ids = symbols["^"] + symbols["_"]
    for token in ipa:
        ids += symbols[token] + symbols["_"]
    ids += symbols["$"]
    raw = net.run(None, {
        "input": np.array([ids], dtype="int64"),
        "input_lengths": np.array([len(ids)], dtype="int64"),
        "scales": np.array([.45, length, .26], dtype="float32"),
    })[0].flatten()
    peak = np.abs(raw).max()
    assert np.isfinite(raw).all() and peak > .02
    # Leave acoustic space for final consonants and the start of playback on phones.
    active = np.flatnonzero(np.abs(raw) > peak * .008)
    first, last = active[0], active[-1] + 1
    raw = raw[max(0, first - 1100):last + 1900]
    rms = np.sqrt(np.mean(raw ** 2))
    pcm = np.pad(raw * min(28700 / peak, 4150 / rms), (1100, 2450)).astype("<i2")
    audio = subprocess.run(
        ["lame", "--silent", "-r", "-s", "22.05", "-m", "m", "-b", "48", "-", "-"],
        input=pcm.tobytes(), stdout=subprocess.PIPE, check=True
    ).stdout
    assert len(audio) > 1600
    return audio, int(last - first)


def generate(prompts):
    folder = HERE / "audio"
    folder.mkdir(exist_ok=True)
    metadata = folder / "manifest.json"
    manifest = json.loads(metadata.read_text()) if metadata.exists() else {}
    for i, text in enumerate(prompts):
        ipa = phonemes(text)
        entry = manifest.get(text, {})
        # Leave space for the similar endings of the hours and minutes.
        pace = 1.19 if text.endswith((" piętnaście.", " pierwsza dwadzieścia.", " kawę dziesięć po ósmej.")) else 1.075
        # Give the /r/ and the initial /kɕ/ their own space.
        clear_cluster = text in {
            "Poproszę sernik.", "Z czego robimy sernik?", "Kupimy ją w księgarni.",
            "Pokrusz ciastka.", "Mam tam trzy jabłka.", "Wymieszaj lemoniadę."
        }
        if text in {"Który tramwaj jedzie do teatru?", "Zamieszaj herbatę łyżeczką."}:
            pace = 1.16
        if clear_cluster:
            pace = 1.13
        if entry.get("pace", 1.075) == pace and entry.get("ipa") == ipa and all((folder / f).exists() for f in entry["files"]):
            continue
        normal, n = render(ipa, pace)
        # Render slow speech separately, retaining the voice's natural pitch.
        for length in (1.44 if clear_cluster else 1.42, 1.52, 1.62, 1.75):
            slow, s = render(ipa, length)
            if s > 1.16 * n and len(slow) >= len(normal) * 1.10:
                break
        if s <= n or len(slow) <= len(normal):
            raise ValueError("Check pace for " + text)
        number = entry.get("number", len(manifest) + 1)
        files = [f"{number:04}.mp3", f"{number:04}-slow.mp3"]
        for file, audio in zip(files, (normal, slow)):
            (folder / file).write_bytes(audio)
        manifest[text] = dict(number=number, ipa=ipa, files=files, samples=[n, s])
        if pace != 1.075:
            manifest[text]["pace"] = pace
        temporary = metadata.with_suffix(".tmp")
        temporary.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
        temporary.replace(metadata)
        if i % 40 == 0:
            print(i + 1, text, n, s, flush=True)
    print(f"{len(prompts)} Polish prompts at two speeds")


if __name__ == "__main__":
    lines = json.loads(Path(sys.argv[1]).read_text()) if len(sys.argv) > 1 else json.loads(
        subprocess.check_output(["node", "course.cjs"], cwd=HERE))["prompts"]
    generate(lines)

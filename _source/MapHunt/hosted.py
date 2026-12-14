"""Create the lightweight dashboard edition from the standalone HTML and its exact voice takes."""
import base64
import hashlib
import io
import json
import wave


def digest(b):
    return hashlib.sha256(b).hexdigest()[:10]


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",",":"))


def silence():
    out = io.BytesIO()
    with wave.open(out, 'wb') as audio:
        audio.setparams((1, 1, 8000, 0, 'NONE', 'NONE'))
        audio.writeframes(bytes([128]) * 160)
    return "data:audio/wav;base64," + base64.b64encode(out.getvalue()).decode()


def build_web(out, source, insert, course, clips, town):
    folder = out / "town-media"
    folder.mkdir(exist_ok=True)

    def store(name, data):
        (folder / name).write_bytes(data)
        return name + "?v=" + digest(data)

    original_art, _ = json.JSONDecoder().raw_decode(town.split("const ART=", 1)[1])
    images = {key: store(key + ".webp", base64.b64decode(value.split(",", 1)[1]))
              for key, value in original_art.items()}
    assert len(images) == 25
    banks, included = {}, set()
    for art, texts in course["packs"].items():
        group = {t: clips[t] for t in texts}
        included.update(texts)
        banks[art] = store(art + ".json", compact(group).encode())
    assert included == set(clips)

    # Keep first-visit pronunciation instant. All other voices load by location.
    starter = {t: clips[t] for t in ("łóżko", "most")}
    web = insert(town, compact(original_art), compact(images))
    web = insert(web, compact(clips), compact(starter))
    web = insert(web, "function readPL(text, el, slow = false)", "function playTake(text, el, slow = false)")
    web = insert(web, "if (prior.player) {", "if (prior.pending) return;\n  if (prior.player) {")
    hosted = insert(source("hosted.js"), "__VOICE_PACKS__", compact(banks))
    hosted = insert(hosted, "__SILENCE__", silence())
    web = insert(web, "function tripClue() {", hosted+"\nfunction tripClue() {\n  prepareVoices(stages[stage].pack || stages[stage].art);")
    web = insert(web, "function startHunt(replay=false){stopLine();",
                 "function startHunt(replay=false){stopLine();prepareVoices('classic');")
    # Avoid an extra download of the town picture before a dashboard deep link.
    web = insert(web, "save();home()</script><script>switch(location.hash.slice(1))",
                 "save();</script><script>switch(location.hash.slice(1))")
    web = insert(web, 'case "shop": visitFriend(2);break;}', 'case "shop": visitFriend(2);break;default:home();}')
    web = insert(web, 'thumbnail?pic(art)', "thumbnail?menuPicture(art)")
    web = insert(web, "${pic(art)}<small>${name}", "${menuPicture(art)}<small>${name}")
    web = insert(web, "function stageLink(i, thumbnail) {",
                 """function menuPicture(art) { return '<img loading="lazy" decoding="async" alt="" src="'+ART[art]+'">'; }
function stageLink(i, thumbnail) {""")
    # Keep the mobile layout in the initial response, without indentation or standalone comments.
    web = "\n".join(line.strip() for line in web.split("\n") if line.strip() and not line.lstrip().startswith("//"))
    # Budget for the shared player including twelve game types and fonts.
    # Keep the dictionary inline so tapping a clue never waits for a network request.
    assert len(web.encode()) < 595000
    store("game.html",web.encode())
    print("Dashboard player",len(web.encode()),"bytes,",len(banks),"voice packs,",len(images),"paintings and characters")
    return digest(web.encode())

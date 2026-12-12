"""Bake the Polish dialogue locally. Credentials never enter the game or asset manifest."""
import hashlib
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import time
import urllib.request
import wave

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'voices'
API = os.environ['P4B_TTS_URL'].rstrip('/')
KEY = (Path.home()/'.config/pc-tts/key').read_text().strip()
OUT.mkdir(exist_ok=True)
def record(who, text, voice, speed, remake=False):
    key = hashlib.sha256(f'{who}|{text}'.encode()).hexdigest()[:16]
    out = OUT / (key + '.mp3')
    if not remake and out.is_file() and out.stat().st_size>1000:
        return
    for attempt in range(4):
        try:
            request = urllib.request.Request(API+'/v1/synthesize',
                json.dumps(dict(text=text.replace('Alex','Aleks'), voice='supertonic:pl-'+voice,
                                speed=round(speed-attempt*.02, 2), format='wav')).encode(),
                {'X-API-Key':KEY,'Content-Type':'application/json'})
            with urllib.request.urlopen(request,timeout=60) as res:
                audio = res.read()
            with wave.open(io.BytesIO(audio),'rb') as w:
                duration = w.getnframes()/w.getframerate()
                if not max(.28, len(text)*.026) < duration < max(3.2,len(text)*.20):
                    raise ValueError(f'Check clip duration {duration}')
            clip = subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-i','pipe:0',
               '-ac','1','-ar','24000','-af','loudnorm=I=-18:TP=-2:LRA=9','-c:a','libmp3lame',
               '-b:a','56k','-f','mp3','pipe:1'],input=audio,capture_output=True,check=True)
            out.with_suffix('.tmp').write_bytes(clip.stdout)
            out.with_suffix('.tmp').replace(out)
            print(key,who,text,round(duration,2),flush=True)
            return
        except Exception as e:
            print('Retrying:', who,text,str(e),flush=True)
            time.sleep(2**attempt)
    raise RuntimeError(f'Failed to record {text}')
if __name__ == '__main__':
    data = json.loads(subprocess.check_output(['node', 'tools/build.cjs','--lines'],cwd=ROOT))
    print(len(data),'recordings requested',flush=True)
    for row in data:
        if len(sys.argv)==1 or row[0] in sys.argv[1:]:
            record(*row)

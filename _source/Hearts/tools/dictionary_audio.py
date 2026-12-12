"""Pack the matching P4B word recordings, then render missing forms with the Polish teaching voice."""
from pathlib import Path
import hashlib, json, os, re, sys, shutil, unicodedata, subprocess, time, io, wave, urllib.request
from record import API, KEY, ROOT, OUT
cache=Path(os.environ.get("P4B_AUDIO_DIR",Path.home()/"Sensaka/Polish4Beginners/docs/audio"))
words=[re.match(r'(\w+)',s)[1] for s in (ROOT/'words.txt').read_text().splitlines() if s]
corpus=json.loads((cache/'index.json').read_text()) if (cache/'index.json').is_file() else {}
known=set(corpus.get('h',[]))
def existing(text):
    if not known:return
    for s in [text,text.capitalize(),text+'.',text.capitalize()+'.']:
        key=hashlib.sha1(f"{corpus['voice']}|{corpus['speed']}|{s}".encode()).hexdigest()[:12]
        if key in known and (cache/(key+'.mp3')).is_file():return cache/(key+'.mp3')
def target(w):return OUT/(hashlib.sha256(('word|'+w).encode()).hexdigest()[:16]+'.mp3')
def render(w):
    # For single letters the Polish alphabet reading is preferable to a truncated consonant.
    sound={'zł':'złoty','alex':'Aleks','w':'wu','z':'zet','u':'u'}.get(w,w)
    for i in range(4):
        try:
            txt=sound.capitalize()+('.' if i!=1 else '!')
            req=urllib.request.Request(API+'/v1/synthesize',json.dumps(dict(text=txt,voice='supertonic:pl-F2',speed=.85-.025*i,format='wav')).encode(),{'X-API-Key':KEY,'Content-Type':'application/json'})
            with urllib.request.urlopen(req,timeout=60) as res: audio=res.read()
            with wave.open(io.BytesIO(audio),'rb') as wav:
                t=wav.getnframes()/wav.getframerate()
                if not .32<t<max(3,len(sound)*.24):raise ValueError('duration')
            # Keep short sounds and consonants at either end of the word.
            command=['ffmpeg','-hide_banner','-loglevel','error','-i','pipe:0','-ac','1','-ar','24000','-af','silenceremove=start_periods=1:start_duration=0.01:start_threshold=-52dB:start_silence=0.08,areverse,silenceremove=start_periods=1:start_duration=0.01:start_threshold=-52dB:start_silence=0.14,areverse,loudnorm=I=-18:TP=-2:LRA=9','-c:a','libmp3lame','-b:a','48k','-f','mp3','pipe:1']
            mp3=subprocess.run(command,input=audio,capture_output=True,check=True).stdout
            if len(mp3)<1800:raise ValueError('too quiet')
            path=target(w); temp=path.with_suffix('.tmp');temp.write_bytes(mp3);temp.replace(path)
            print(w,round(t,1),len(mp3),flush=True);return
        except Exception as e:
            print(w,'retry',type(e).__name__,flush=True)
            time.sleep(i+1)
    print('MISSING',w,flush=True)
if __name__=='__main__':
    todo=[]
    for w in words:
        if len(sys.argv)>1 and w not in sys.argv[1:]:continue
        if target(w).exists():continue
        source=existing(w)
        if source:shutil.copyfile(source,target(w))
        else:todo.append(w)
    print(len(todo),'to render',flush=True)
    for w in todo: render(w)

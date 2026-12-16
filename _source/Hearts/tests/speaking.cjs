// Release 4f0529a fixture has two profiles, a shared date and a paid tea errand.
// Isolated contexts only. All mic input comes from game clips or silence.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const fixture=fs.readFileSync(path.join(__dirname,'fixtures/released-4f0529a.json'),'utf8');
const build=path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawPhone/index.html'));
async function run(engine){
  const b=await engine.launch(engine===chromium&&process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    const errors=[],site='https://practice.invalid/play/heart/';
    p.setDefaultTimeout(9000);
    p.on('pageerror',err=>errors.push(err.message));
    await p.route('**/*',route=>{
      const r=route.request(),url=r.url();
      if(url.startsWith('blob:https://practice.invalid/')&&r.method()==='GET')return route.continue();
      if(!url.startsWith(site)||r.method()!=='GET'){errors.push(r.method()+' '+url);return route.abort()}
      const f=url.slice(site.length);
      if(f==='index.html')return route.fulfill({path:build,contentType:'text/html'});
      if(/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(f))return route.fulfill({path:path.join(path.dirname(build),f)});
      return route.fulfill({body:'<title>Test</title>',contentType:'text/html'});
    });
    await p.goto(site+'start');
    await p.evaluate(s=>localStorage.setItem('p4b.hearts.1',s),fixture);
    await p.goto(site+'index.html');
    const load=()=>p.evaluate(()=>localStorage.getItem('p4b.hearts.1'));
    const tap=sel=>p.locator(sel).first().tap();
    const click=name=>tap('[data-do="'+name+'"]');
    assert.equal(await load(),fixture);
    const before=JSON.parse(fixture).extraProfiles[2].slots.witek;
    const total=await p.evaluate(async()=>{
      const check=(v,m)=>{if(!v)throw Error(m)};
      check(speakingBank.length===24,'bank size');
      const ctx=new OfflineAudioContext(1,1,16000);
      for(const {word} of speakingWords)for(const id of ['word','guide']){
        const raw=await ctx.decodeAudioData(await recordingData(AUDIO[id+'|'+word]));
        const x=raw.getChannelData(0);
        const r=PolishSounds.check(x,word,speakingBank);
        check(r.kind==='strong',id+' '+word+' '+r.kind);
        const other=word==='ciasto'?'ciastko':'ciasto';
        check(PolishSounds.check(x,other,speakingBank).kind==='different','wrong word '+word);
        if(id!=='word')continue;
        // Quiet input and a short tap at the end of a full microphone buffer.
        const quiet=new Float32Array(56000);
        const scale=.008/x.reduce((m,s)=>Math.max(m,Math.abs(s)),0);
        quiet.set(x.map(s=>s*scale),4800);
        quiet.fill(.04,54500,54700);
        check(PolishSounds.check(quiet,word,speakingBank).kind==='strong','quiet '+word);
        if(word==='rogalik'){
          // Near ties can earn partial credit for either candidate, never full pay.
          const refs=speakingBank.find(([w])=>w===word)[1];
          const tie=[['other',refs],[word,refs]];
          check(PolishSounds.check(x,word,tie).kind==='close','near tie');
          check(PolishSounds.check(x,'kawa',tie).kind==='unclear','unrelated tie');
          let seed=123;
          const noisy=Float32Array.from({length:56000},()=>{
            seed=(Math.imul(seed,1664525)+1013904223)>>>0;
            return .04*(seed/4294967296-.5);
          });
          check(!PolishSounds.features(noisy),'background noise');
          const hiss=noisy.map((v,i)=>i>10000&&i<21000?v:0);
          check(!PolishSounds.features(hiss),'isolated hiss');
          const tone=hiss.map((v,i)=>v ? .2*Math.sin(i*.18) : 0);
          check(!PolishSounds.features(tone),'isolated tone');
          for(let i=0;i<x.length/.8;i++)noisy[i+4800]+=x[Math.floor(i*.8)]*scale*40;
          check(['strong','close'].includes(PolishSounds.check(noisy,word,speakingBank).kind),'lower, slower voice with noise');
        }
      }
      for(const x of [new Float32Array(40000),Float32Array.from({length:16000},(_,i)=>.3*Math.sin(i/5))])
        check(PolishSounds.check(x,'kawa',speakingBank).kind==='unclear','noise');
      const g=newGame('alex',0,123),seen=new Set();
      for(let d=1;d<=8;d++){
        g.day=d;
        const daily=speakingDaily(g);
        for(const t of daily){
          seen.add(t.word);
          check(paySpeaking(g,t.word,'unclear')===0&&paySpeaking(g,t.word,'different')===0,'miss');
          check(paySpeaking(g,t.word,'close')===1&&paySpeaking(g,t.word,'strong')===2,'upgrade');
          check(!paySpeaking(g,t.word,'strong')&&!paySpeaking(g,t.word,'close'),'repeat');
        }
        check(speakingTotal(g)===9&&g.coins===20+d*9,'cap');
        check(!paySpeaking(g,speakingWords.find(t=>!daily.includes(t)).word,'strong'),'practice');
      }
      check(seen.size===24,'rotation');
      g.day++;g.stage='ending';check(!paySpeaking(g,speakingDaily(g)[0].word,'strong'),'ending');
      return seen.size;
    });
    assert.equal(total,24);
    await p.evaluate(()=>{
      window.testMode='deny';window.micCalls=0;
      const media=window.testMedia=navigator.mediaDevices||{};
      if(!navigator.mediaDevices)Object.defineProperty(navigator,'mediaDevices',{value:media});
      Object.defineProperty(media,'getUserMedia',{value:async()=>{
        window.micCalls++;
        if(window.testMode==='deny')throw new DOMException('Denied','NotAllowedError');
        const ctx=window.testCtx??=new AudioContext();await ctx.resume();
        const dest=window.testDest=ctx.createMediaStreamDestination();
        window.testTrack=dest.stream.getAudioTracks()[0];
        if(window.testMode==='wait')await new Promise(r=>window.grantTestMic=r);
        return dest.stream;
      }});
    });
    await click('work-board');await click('speak-open');
    assert.equal(await p.evaluate(()=>window.micCalls),0);
    await click('speak-start');await p.waitForFunction(()=>voiceSession?.error?.includes('blocked'));
    assert.equal(await load(),fixture);
    await p.evaluate(()=>window.testMode='wait');await click('speak-start');
    await p.waitForFunction(()=>!!window.grantTestMic);await click('speak-close');
    await p.evaluate(()=>window.grantTestMic());await p.waitForFunction(()=>window.testTrack.readyState==='ended');
    await click('speak-open');
    await p.evaluate(()=>window.testMode='stream');
    const record=async(type)=>{
      await click('speak-start');await p.waitForFunction(()=>voiceSession.mode==='listening');
      if(type!=='silent')await p.evaluate(async type=>{
        const w=voiceSession.target.word;
        const word=type==='right'?w:speakingWords.find(t=>t.word!==w).word;
        const ctx=window.testCtx,source=ctx.createBufferSource();
        source.buffer=await ctx.decodeAudioData(await recordingData(AUDIO['word|'+word]));
        source.connect(testDest);
        await new Promise(resolve=>{source.onended=resolve;source.start()});
      },type);
      await p.waitForTimeout(300);
      await click('speak-stop');await p.waitForFunction(()=>!!voiceSession.result);
      assert.equal(await p.evaluate(()=>window.testTrack.readyState),'ended');
      return p.evaluate(()=>voiceSession.result);
    };
    assert.equal((await record('silent')).gain,0);
    assert.equal((await record('wrong')).gain,0);
    assert.equal((await record('right')).gain,3);
    await click('speak-replay');await p.waitForFunction(()=>voiceSession.mode!=='playing');
    assert.equal((await record('right')).gain,0);
    const saved=await load(),after=JSON.parse(saved).extraProfiles[2].slots.witek;
    assert.equal(after.coins,before.coins+3);
    assert.ok(JSON.stringify(after.speaking).length<120);
    delete after.speaking;after.coins-=3;assert.deepEqual(after,before);
    assert.deepEqual(JSON.parse(saved).slots,JSON.parse(fixture).slots);
    await click('speak-start');await p.waitForFunction(()=>voiceSession.mode==='listening');
    await click('speak-close');
    assert.ok(await p.evaluate(()=>!voiceSession&&testTrack.readyState==='ended'));
    await p.reload();
    assert.equal(await p.evaluate(()=>speakingTotal(game)),3);
    await click('journal');await click('speak-open');
    for(const [w,h] of [[320,568],[844,390],[1280,720]]){
      await p.setViewportSize({width:w,height:h});
      for(const lang of ['en','de','tr','vi','zh']){
        await p.evaluate(lang=>{
          prefs.language=lang;prepareLanguage();chooseSpeaking('słonecznik');
          voiceSession.clip=new Float32Array(16000);
          voiceSession.result={kind:'close',gain:1};
          for(const grid of [true,false]){
            voiceSession.grid=grid;renderSpeaking();
            if(voiceLab.scrollWidth>voiceLab.clientWidth+1)throw Error('overflow '+lang);
          }
        },lang);
      }
    }
    await click('speak-close');
    await p.evaluate(()=>showDefinition('kawa'));
    await tap('#lookup [data-do=speak-open]');
    assert.equal(await p.evaluate(()=>voiceSession.target.word),'kawa');
    await click('speak-close');assert.equal(await load(),saved);
    assert.deepEqual(errors,[]);
    console.log(engine.name(),'48 word clips, quiet and noisy speech, near ties, mic denial, delayed permission, silence, wrong word, retry, playback, daily bonus, old save, profiles and five languages passed');
  }finally{await b.close()}
}
(async()=>{for(const engine of [chromium,webkit])await run(engine)})().catch(err=>{console.error(err);process.exitCode=1});

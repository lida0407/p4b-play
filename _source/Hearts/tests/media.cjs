const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true});
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    await p.goto(url);
    const media=await p.evaluate(async()=>{
      const ctx=new OfflineAudioContext(1,1,24000),warnings=[],clips=Object.entries(AUDIO);
      let shortest=Infinity,longest=0;
      for(let k=0;k<clips.length;k+=8)await Promise.all(clips.slice(k,k+8).map(async([key,uri])=>{
        const file=Uint8Array.from(atob(uri.split(',')[1]),c=>c.charCodeAt(0));
        const samples=await ctx.decodeAudioData(file.buffer);
        if(samples.duration<.28||samples.duration>12||!samples.getChannelData(0).some(v=>Math.abs(v)>.04))warnings.push(key);
        shortest=Math.min(shortest,samples.duration);
        longest=Math.max(longest,samples.duration);
      }));
      for(const [name,src] of Object.entries(ASSETS)){
        const pic=new Image();pic.src=src;await pic.decode();
        if(pic.naturalWidth<(name.startsWith('body-')?200:240)||pic.naturalHeight<340)warnings.push(name);
      }
      const lines=new Set(clips.map(([k])=>k.split('|')[1]));
      return {images:Object.keys(ASSETS).length,voices:clips.length,lines:lines.size,shortest,longest,warnings};
    });
    console.log(media);
    assert.deepEqual(media.warnings,[]);
    const pack=await p.evaluate(()=>Object.keys(ASSETS).filter(key=>key.startsWith('romance-')).sort());
    const stickers=await p.evaluate(()=>Object.keys(ASSETS).filter(k=>k.startsWith('sticker-')).sort());
    const arrivals=await p.evaluate(()=>typeof ARRIVALS==='undefined'?0:Object.keys(ARRIVALS).length);
    assert.equal(media.images-pack.length-stickers.length,266+arrivals*6+(arrivals?60+208+19:0));
    if(arrivals||pack.some(k=>k.endsWith('-phase8')))assert.deepEqual(stickers,['alex','bruno','kasia','leon','maja','ola'].map(id=>'sticker-'+id));
    else assert.deepEqual(stickers,[]);
    if(pack.length)assert.deepEqual(pack,require('node:fs').readdirSync(path.join(__dirname,'../art'))
      .filter(f=>/^romance-[a-z0-9-]+\.webp$/.test(f)).map(f=>f.slice(0,-5)).sort());
    assert.equal(media.voices,arrivals?(pack.length?7383:7355):stickers.length?5738:5644);
    await p.evaluate(()=>{
      prefs.motion=false;prefs.muted=true;
      if(Object.keys(DICT).length<1897)throw Error('Dictionary incomplete');
      for(const w of Object.keys(DICT))if(!AUDIO['word|'+w])throw Error('No pronunciation for '+w);
      for(const key of Object.keys(AUDIO)){
        const line=key.split('|')[1];
        for(const word of line.match(/\p{L}+/gu))if(!DICT[word.toLowerCase()])throw Error(word);
      }
      for(const group of [talkLines,pastimeLines,lateLines,eveningLines,pathLines,personalLines,responseLines,domesticLines,careerLines,seasonLines,practiceLines,romanceLines])group((id,lines)=>{for(const l of [lines].flat(Infinity))if(!AUDIO[id+'|'+pl(l)])throw Error('Missing evening audio '+id+' '+l)});
      for(const [id,p] of Object.entries(NEIGHBOURS))for(const line of p.lines)if(!AUDIO[id+'|'+pl(line)])throw Error(line);
      for(const line of Object.values(CITY_LINES).flat().concat(PLACE_WORDS,ITEM_WORDS,WORK_LINES))if(!AUDIO[COACH+'|'+pl(line)])throw Error(line);
      for(const me of IDS)for(const id of IDS.filter(x=>x!==me)){
        const g=newGame(me), f=g.friends[id];
        const expect=(who,line)=>{if(!AUDIO[who+'|'+pl(line)])throw Error('Missing audio for '+who+' '+line)};
        for(const m of STORIES[id].concat(outings(me,id))){
          expect(id,m.start);expect(id,m.focus);
          for(const a of m.answers){expect(me,a.line);expect(id,a.reply)}
        }
        for(const line of [...DATE_REPLIES,...Object.values(PROMISES).flat(),...Object.values(LOCAL_DATES).map(row=>row[1])])expect(me,line);
        f.n=5;
        for(const love of [true,false]){
          f.dating=love;g.scene={id,romance:love};ballLines(g).forEach(([who,line])=>expect(who,line));
        }
      }
    });
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

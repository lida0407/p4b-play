const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
// GitHub keeps a single copy of each recording and illustration in heart/media.
// The standalone source bundle also works without that directory.
const released=fs.existsSync(path.join(root,'media.json'))?JSON.parse(read('media.json')):{};
function assetFile(f){
  const local=path.join(root,f);
  if(fs.existsSync(local)||!released[f])return local;
  if(!/^media\/[a-f0-9]{24}\.(webp|mp3)$/.test(released[f]))throw Error('Unexpected public media path');
  return path.join(root,'../../heart',released[f]);
}
const publicFiles={};
const localArt=process.argv.includes('--local-art')&&!process.argv.includes('--asset-map');
const arrivals=JSON.parse(read('expansion/cast.json'));
const baseCast=id=>!Object.hasOwn(arrivals,id);
const scripts=['cast.js','stories.js','extras.js','pairs.js','city.js','talk.js','work.js','engine.js','evening.js','paths.js','letters.js','learning.js','plans.js','domestic.js','career.js','flat.js','pastimes.js','seasons.js','streets.js','practice.js','yearbook.js','romance.js'].map(read).join('\n')+
  '\nconst ARRIVALS='+JSON.stringify(arrivals)+';\n'+read('expansion/register.js')+'\n'+read('expansion/groups.js');
const {sports,CAST,IDS,STORIES,EXTRA,PAIRS,PLACES,NEIGHBOURS,CITY_LINES,PROMISES,PLACE_WORDS,ITEM_WORDS,DATE_REPLIES,LOCAL_DATES,WORK_LINES,lateLines,pastimeLines,talkLines,eveningLines,pathLines,personalLines,responseLines,domesticLines,careerLines,seasonLines,practiceLines,romanceLines}=vm.runInNewContext(scripts+'\n;({sports:typeof SPORT_TALKS===\'undefined\'?null:SPORT_TALKS,CAST,IDS,STORIES,PAIRS,EXTRA,PLACES,NEIGHBOURS,CITY_LINES,PROMISES,PLACE_WORDS,ITEM_WORDS,DATE_REPLIES,LOCAL_DATES,WORK_LINES,lateLines,pastimeLines,talkLines,eveningLines,pathLines,personalLines,responseLines,domesticLines,careerLines,seasonLines,practiceLines,romanceLines})');
const manifest=new Map(), examples={},meanings=new Set();
function speak(id,line){
  if(!line)return;
  if(Array.isArray(line))return line.forEach(item=>speak(id,item));
  const [pl,en]=line.split('|');
  meanings.add(en);
  if(!en||!pl||line.split('|').length!==2) throw Error(line);
  const {voice,speed=.89}=CAST[id]||NEIGHBOURS[id]||{voice:'F2'};
  for(const word of pl.toLowerCase().match(/\p{L}+/gu)||[]){
    const length=s=>s.length+(s.split('|')[0].includes(' ')?0:1000);
    if(!examples[word]||length(line)<length(examples[word][1]))examples[word]=[id,line];
  }
  manifest.set(id+'|'+pl,[id,pl,voice,speed]);
}
function meeting(id,s,partners=IDS){
  speak(id,s.start);speak(id,s.focus);
  for(const a of s.answers.concat(s.extra||[])){
    speak(id,a.reply);
    for(const me of partners)if(me!==id)speak(me,a.line);
  }
}
for(const [id,scenes] of Object.entries(STORIES))for(const s of scenes)meeting(id,s);
for(const id of IDS) {
  for(const s of EXTRA.visits)meeting(id,s);
  for(const line of EXTRA.lines)speak(id,line);
  for(const line of EXTRA.endings[id].lines)speak(id,line);
}
for(const [key,scene] of Object.entries(PAIRS)){const ids=key.split('-');for(const id of ids)meeting(id,scene,ids)}
for(const [id,n] of Object.entries(NEIGHBOURS))speak(id,n.lines);
for(const line of [...Object.values(CITY_LINES).flat(),...PLACE_WORDS,...ITEM_WORDS])speak('guide',line);
for(const id of IDS)for(const lines of Object.values(PROMISES))speak(id,lines);
for(const id of IDS)speak(id,[...DATE_REPLIES,...Object.values(LOCAL_DATES).map(row=>row[1])]);
speak('guide',WORK_LINES);talkLines(speak);pastimeLines(speak);lateLines(speak);
eveningLines(speak);
pathLines(speak);personalLines(speak);responseLines(speak);domesticLines(speak);careerLines(speak);seasonLines(speak);practiceLines(speak);romanceLines(speak);
const halfway=JSON.parse(read('halfway/scenes.json'));
if(Object.keys(halfway).length!==19)throw Error('Incomplete Halfway Love gallery');
for(const [key,s] of Object.entries(halfway)){
  const speakers=s.dialogue.map(([id])=>id);
  if(!PAIRS[key]||PAIRS[key].title!==s.outing||speakers.sort().join('-')!==key)
    throw Error('Halfway Love outing or speakers do not match '+key);
  speak('guide',s.title);
  for(const [id,line] of s.dialogue)speak(id,line);
}
const extraScenes=localArt?JSON.parse(read('phase8/scenes.json')):[];
const comics=JSON.parse(read('reactions/lines.json'));
for(const id of IDS){
  if(arrivals[id])comics.jokes[id]=arrivals[id].choices.map(({reply},i)=>[i?3:2,reply.pl+'|'+reply.en]);
  for(const [,line] of [...comics.reactions,...comics.jokes[id]])speak(id,line);
}
for(const s of extraScenes){
  for(const id of s.pair.split('-'))speak(id,[s.ask,s.yes,s.no,s.afterNo,s.afterYes]);
}
if(sports)for(const topic of Object.values(sports).flat()){
  for(const id of topic.roles[1])speak(id,topic.opening);
  topic.turns.forEach(([question,...choices],i)=>{
    for(const id of topic.roles[i])speak(id,[question,...choices.map(c=>c[1])]);
    for(const [line,,closing] of choices){
      for(const me of IDS)speak(me,line);
      if(closing)for(const id of topic.roles[0])speak(id,closing);
    }
  });
}
// Share recordings only between speakers assigned the same Polish voice.
const voiceRefs={};
{
  const clips=new Map();
  for(const [key,[id,pl,voice]] of manifest)if(baseCast(id))clips.set(voice+'|'+pl,key);
  for(const [key,[id,pl,voice]] of manifest)if(arrivals[id]){
    const signature=voice+'|'+pl;
    if(clips.has(signature)){voiceRefs[key]=clips.get(signature);manifest.delete(key)}
    else clips.set(signature,key);
  }
}
if(process.argv.includes('--lines')){fs.writeFileSync(1,JSON.stringify([...manifest.values()])+'\n');process.exit()}
const dev=process.argv.includes('--dev'),phone=process.argv.includes('--phone');
const out=path.resolve(process.env.HEARTS_BUILD_DIR||path.join(root,'../outputs'));
const phoneRoot=path.join(out,'HeartsInWarsawPhone');
if(phone)fs.mkdirSync(path.join(phoneRoot,'media'),{recursive:true});
const dict={};
const sights=JSON.parse(read('walk/sights.json'));
const extraWords=Object.entries(sights).filter(([,v])=>v).map(([key,[meaning]])=>key+' '+meaning).join('\n');
const words=read('words.txt').trim()+(localArt?'\n'+read('phase8/words.txt').trim():'')+'\n'+read('reactions/words.txt').trim()+'\n'+read('expansion/words.txt').trim()+'\n'+read('halfway/words.txt').trim()+'\n'+extraWords;
for(const entry of words.split(/\r?\n/)){
  const [,word,base,gloss]=entry.match(/^(\p{L}+)(?:\(([^)]+)\))? (.+)$/u)||[];
  if(!word||dict[word])throw Error('Invalid or duplicate definition '+entry);
  dict[word]=[base||word,gloss,...(examples[word]||[])];
}
for(const entry of [...Object.values(STORIES).flat(),...EXTRA.visits,...Object.values(PAIRS)]){
  for(const [,part] of entry.tip.matchAll(/\[([^\]]+)\]/gu))
    for(const word of part.toLowerCase().match(/\p{L}+/gu))if(!dict[word])throw Error('Missing tip definition '+word);
}
for(const word in examples)if(!dict[word])throw Error('Missing definition '+word);
console.log(Object.keys(dict).length,'dictionary entries');
const art={},voices={},score={};
for(const name of ['city','date','home'])score[name]=encode('music/'+name+'.mp3','audio/mpeg');
function encode(f,type){
  const file=fs.readFileSync(assetFile(f));
  if(phone&&!type.startsWith('font/')){
    const name='media/'+crypto.createHash('sha256').update(file).digest('hex').slice(0,24)+path.extname(f);
    publicFiles[f]=name;
    fs.writeFileSync(path.join(phoneRoot,name),file);
    return name;
  }
  return 'data:'+type+';base64,'+file.toString('base64');
}
const artFiles=new Set(Object.keys(released).filter(f=>f.startsWith('art/')).map(f=>f.slice(4)));
if(fs.existsSync(path.join(root,'art')))for(const f of fs.readdirSync(path.join(root,'art')))artFiles.add(f);
for(const file of [...artFiles].sort())if(file.endsWith('.webp')&&file!=='town.webp'&&!file.startsWith('romance-'))
  art[file.slice(0,-5)]=encode('art/'+file,'image/webp');
// Publish only the named gallery illustrations. Private packs stay opt-in.
for(const key of Object.keys(halfway))art['halfway-'+key]=encode('halfway/'+key+'.webp','image/webp');
{
  const album=JSON.parse(read('expansion/album/manifest.json'));
  for(const [id,person] of Object.entries(arrivals)){
    const row=album[id];
    if(row?.role!==person.role||row.name!==person.name)throw Error('Missing cast album for '+id);
    for(const category of ['portraits','scenes','map','seasonal']){
      for(const [variant,file] of Object.entries(row[category])){
        if(!/^[a-z-]+$/.test(variant)||file!==category+'/'+id+'-'+variant+'.webp')throw Error('Invalid cast art '+file);
        art[category+'-'+id+'-'+variant]=encode('expansion/album/'+file,'image/webp');
      }
    }
  }
  for(const id of Object.keys(arrivals))for(const type of ['fullBody','summer','shock','panic','blush','laughter']){
    const key=id+'-'+type;
    art[key]=encode('expansion/'+key+'.webp','image/webp');
  }
  for(const id of IDS){
    const looks=['gym-front','gym-back','pool-front','pool-back'];
    if(arrivals[id]?.ball)looks.push('ball');
    for(const look of looks){
      const key=id+'-'+look;
      art[key]=encode('expansion/'+key+'.webp','image/webp');
    }
  }
  for(const id of IDS.filter(baseCast))art['sticker-'+id]=encode('reactions/'+id+'.webp','image/webp');
  if(localArt)for(const file of fs.readdirSync(path.join(root,'art')).sort()){
    if(/^romance-[a-z0-9-]+[.]webp$/.test(file))art[file.slice(0,-5)]=encode('art/'+file,'image/webp');
  }
}
for(const s of extraScenes)if(!art[s.art])throw Error('Missing local illustration '+s.art);
for(const id of IDS.filter(baseCast))for(let i=0;i<12;i++)
  if(!art[id+i]&&!dev)throw Error('Missing sprite '+id+i);
for(const [,,name] of Object.values(PLACES))
  if(!art[name]&&!dev)throw Error('Missing setting '+name);
if(!dev){
  for(const season of ['spring','summer','autumn','winter']){
    for(const key of season==='winter'?['city']:['city','park','warsaw','river','tram','market','cafe']){
      if(!art[key+'-'+season])throw Error('Missing '+key+'-'+season);
    }
  }
  for(const name of ['salon',...['tv','beer','cards','vinyl','tea','sky'].map(k=>'night-'+k),'food-flour','food-potato','food-cheese','application','apron','parcel',...['pot','plant','lamp','vinyl','chair','table'].map(k=>'decor-'+k),...Array.from({length:6},(_,i)=>'dish'+i),...IDS.filter(baseCast).flatMap(id=>[0,1,2].map(n=>'snap-'+id+n)),...Object.keys(NEIGHBOURS).filter(baseCast).map(id=>'snap-'+id),'kitchen','recipe0','recipe1','recipe2','recipe3',...Object.keys(NEIGHBOURS).filter(baseCast).map(id=>'walk-'+id),...IDS.filter(baseCast).flatMap(id=>Array.from({length:6},(_,i)=>['walk-'+id+i,'body-'+id+i]).flat())])if(!art[name])throw Error('Missing '+name);
}
if(!dev)for(const job of ['cafe','market','florist','bakery'])for(let i=0;i<6;i++)if(!art['stock-'+job+i])throw Error('Missing product '+job+i);
for(const w of Object.keys(dict))manifest.set('word|'+w,['word',w,'F2',.85]);
for(const k of manifest.keys()){
  const name=crypto.createHash('sha256').update(k).digest('hex').slice(0,16);
  const f='voices/'+name+'.mp3';
  if(dev&&!fs.existsSync(assetFile(f)))continue;
  voices[k]=encode(f,'audio/mpeg');
}
if(dev)for(const [key,source] of Object.entries(voiceRefs))if(!voices[source])delete voiceRefs[key];
let html=read('index.html');
if(phone)html=html.replace('  <!--MEDIA-->\n','');
const licenses=['Nunito','Fraunces'].map(name=>'/* '+read('fonts/OFL-'+name+'.txt')+' */').join('\n');
const css=licenses+'\n'+(read('game.css')+'\n'+read('year.css')+'\n'+read('work.css')+'\n'+read('evening.css')+'\n'+read('year2.css')+'\n'+read('home.css')+'\n'+read('seasons.css')+'\n'+read('practice.css')+'\n'+read('yearbook.css')+'\n'+read('phone.css')+'\n'+read('phone-story.css')+'\n'+read('phone-life.css')+'\n'+read('phone-study.css')+'\n'+read('lively.css')+'\n'+read('backpack.css')+'\n'+read('habits.css')+'\n'+read('romance.css')+'\n'+read('localize.css')+(localArt?'\n'+read('phase8/style.css'):'')+'\n'+read('reactions/style.css')+'\n'+read('expansion/style.css')+'\n'+read('halfway/style.css')+'\n'+read('speaking/style.css')).replace(/file\((\w+)\)/g,(_,name)=>'url('+encode('fonts/'+name+'.woff2','font/woff2')+')');
// Keep the large ASCII recordings outside the executable JavaScript. Only
// referenced image and audio chunks become strings on a phone's JS heap.
const blocks=[];
function pack(entries){
  let chunk='',rows=[];
  const flush=()=>{if(chunk)blocks.push(chunk);chunk=''};
  for(const [key,value] of Object.entries(entries)){
    if(chunk.length+value.length>192*1024)flush();
    rows.push([key,blocks.length,chunk.length,value.length]);
    chunk+=value;
  }
  flush();return JSON.stringify(rows);
}
const bank=object=>phone?JSON.stringify(object):'mediaIndex('+pack(object)+')';
const translations=JSON.parse(read('translations.json'));
if(localArt)Object.assign(translations,JSON.parse(read('phase8/translations.json')));
Object.assign(translations,JSON.parse(read('reactions/translations.json')),JSON.parse(read('expansion/translations.json')),JSON.parse(read('expansion/group-translations.json')),JSON.parse(read('halfway/translations.json')),JSON.parse(read('speaking/translations.json')));
Object.assign(translations,JSON.parse(read('walk/translations.json')),JSON.parse(read('living/translations.json')));
for(const [w,row] of Object.entries(sights)){
  if(!dict[w]||(!dev&&!voices['word|'+w]))throw Error('Missing sight or recording '+w);
  if(row)translations[row[0]]??=row.slice(1);
}
const names=new Set([...Object.values(CAST),...Object.values(NEIGHBOURS)].map(c=>c.name));
for(const [,gloss] of Object.values(dict))meanings.add(gloss);
for(const key of meanings){
  if(!names.has(key)&&!Object.hasOwn(translations,key))throw Error('Missing lesson translation for '+key);
}
for(const [key,values] of Object.entries(translations)){
  const markers=s=>(s.match(/%|\{name\}/g)||[]).sort().join();
  if(!Array.isArray(values)||values.length!==4||values.some(x=>typeof x!=='string'||!x.trim()||
    /[<>|▁⁇�]/.test(x)||markers(x)!==markers(key)))throw Error('Invalid translations for '+key);
}
// Keep the heavy geometry separate from the illustrated phone and Pages start-up path.
// The single-file edition retains the same implementation in a dormant function.
const streets=JSON.parse(read('walk/objects.json'));
const streetWords=Object.values(streets).flat();
if(Object.keys(streets).length!==16 || new Set(streetWords).size!==60 || streetWords.some(w=>!dict[w]||(!dev&&!voices['word|'+w])))throw Error('Missing street object or recording');
const install=['function installWarsawWalk(){','"use strict";',read('walk/kit.js'),
  'const {T,Kit,seeded,facades,townhouse,bench,lampPost,awning,outer,tree,seasonOf,draw:drawShape,buildThing,friend,makeTram,makeSwan,makeBird,createChatter,CITY_STOCK}=WarsawKit;',
  'const pools=CITY_WORDS;',...['world','paths','boulevard','neighbours','counter','interior','wander','inspect','life','view'].map(name=>read('walk/'+name+'.js')),'}'].join('\n');
const optional='(function(){\n'+install+'\ninstallWarsawWalk()\n})()\n';
new vm.Script(optional);
if(/localStorage|indexedDB|sessionStorage|play-cloud|\/Users\/|p4b:|PRIVATE_STORIES/i.test(optional))throw Error('Check graphics-only bundle');
const hash=crypto.createHash('sha256').update(optional).digest();
const streetFile=phone?'media/'+hash.toString('hex').slice(0,24)+'.js':'';
if(phone)fs.writeFileSync(path.join(phoneRoot,streetFile),optional);
const code=['const TRANSLATIONS='+JSON.stringify(translations)+';','const DICT='+JSON.stringify(dict)+';',read('media.js'),
  'const ASSETS='+bank(art)+', AUDIO='+bank(voices)+', SCORE='+bank(score)+';',scripts,...['icons.js','audio.js','ui.js','localize.js','dialogue.js','journal.js','year.js','wordbook.js','work-ui.js','evening-ui.js','lessons-ui.js','plans-ui.js','flat-ui.js','career-ui.js','season-ui.js','practice-ui.js','yearbook-ui.js','phone.js','pastimes-ui.js','backpack.js','backpack-ui.js','habits.js','sketch.js','habits-ui.js','dawn.js','romance-ui.js'].map(read),
  ...(localArt?['const PRIVATE_STORIES='+JSON.stringify(extraScenes)+';',read('phase8/ui.js')]:[]),
  'const COMICS='+JSON.stringify(comics)+';',read('reactions/ui.js'),'const VOICE_REFS='+JSON.stringify(voiceRefs)+';',read('expansion/ui.js'),read('expansion/album-ui.js'),read('expansion/groups-ui.js'),
  'const HALFWAY='+JSON.stringify(halfway)+';',read('halfway/ui.js'),
  'const SOUND_TEMPLATES='+JSON.stringify(JSON.parse(read('speaking/bank.json')))+';',
  read('speaking/match.js'),read('speaking/capture.js'),read('speaking/ui.js'),
  'const CITY_WORDS='+JSON.stringify(streets)+', CITY_SIGHTS='+JSON.stringify(Object.keys(sights))+', WALK_FILE='+JSON.stringify(streetFile)+', WALK_INTEGRITY="sha256-'+hash.toString('base64')+'";',
  phone?'':install,read('walk/rules.js'),read('walk/discover.js'),read('walk/play.js'),read('walk/rooms.js'),
  'const SENTENCE_SOUNDS='+JSON.stringify(JSON.parse(read('speaking/sentences.json')))+';',
  ...['schedule','bonds','missions','conversations','panels','routes','venue','voice','events'].map(name=>read('living/'+name+'.js')),
  read('actions.js')].join('\n');
new vm.Script(code);
html=html.replace('<!--MEDIA-->',()=>blocks.map((text,i)=>'<script id="media-'+i+'" type="application/octet-stream">'+text+'</script>').join('\n'));
html=html.replace('/*CSS*/',()=>css+'\n'+read('walk/walk.css')+'\n'+read('walk/menu.css')+'\n'+read('walk/wander.css')+'\n'+read('living/style.css')).replace('/*JS*/',()=>code.replace(/<\/script/gi,'<\\/script'));
if(/\/Users\/|X-API-Key|localhost|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}/.test(html)) throw Error('private reference in build');
fs.mkdirSync(out,{recursive:true});
if(phone){
  if(process.argv.includes('--asset-map'))fs.writeFileSync(path.join(out,'HeartsMedia.json'),JSON.stringify(publicFiles,null,2)+'\n');
  const launcher=path.join(phoneRoot,'PlayOnPhone.command');
  fs.copyFileSync(path.join(root,'tools/phone.cjs'),launcher);
  fs.chmodSync(launcher,0o755);
}
const dest=phone?path.join(phoneRoot,'index.html'):dev?path.join(root,'../.qa/hearts/preview.html'):path.join(out,'HeartsInWarsawYear.html');
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest,html);
console.log(path.basename(dest),Buffer.byteLength(html),Object.keys(art).length,'images', Object.keys(voices).length,'clips of',manifest.size,Object.keys(score).length,'soundtracks');

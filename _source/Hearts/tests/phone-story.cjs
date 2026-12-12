// Pass --style after the HTML path to preview phone-story.css before bundling.
// --shots saves JPEG previews to the QA folder. --all-pairs repeats the four
// touch layouts for all 30 ordered player and partner combinations.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/mobile-story');
const url=pathToFileURL(path.resolve(process.argv.slice(2).find(a=>!a.startsWith('--'))||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
const snapshots=process.argv.includes('--shots'),allPairs=process.argv.includes('--all-pairs');
if(snapshots)fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,
    args:['--disk-cache-size=1','--media-cache-size=1','--disable-gpu-shader-disk-cache']});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:390,height:844},hasTouch:true,isMobile:true});
    p.setDefaultTimeout(7500);
    const errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await p.goto(url);
    if(process.argv.includes('--style'))await p.addStyleTag({path:path.resolve(__dirname,'../phone-story.css')});
    await p.evaluate(async()=>{
      await document.fonts.ready;
      Object.assign(prefs,{music:false,effects:false,motion:false,autoplay:false,translations:true});
      // Select a scene immediately before a choice. Drive the choices themselves with touch.
      window.setStory=(label,player='alex',other='kasia')=>{
        closeSheet();window.scrollTo(0,0);
        if(label.startsWith('picker')){
          game=null;picked=player;fullLook=label==='picker-full';wear=fullLook?4:0;
          delete slots[player];
          if(label==='picker-resume')slots[player]=newGame(player);
          redraw(false);return;
        }
        const g=game=newGame(player,0,100),f=g.friends[other];
        g.coins=1234;g.day=267;
        const eligible=()=>Object.assign(f,{n:5,spark:2,dating:true,dates:8});
        if(['ball','married','solo','friends','engaged'].includes(label)){
          g.day=YEAR_END;
          if(label!=='solo'){
            eligible();g.partner=other;Object.assign(f,{steady:true,love:true,home:true,decisions:{steady:1,love:1,home:1}});
          }
          endDay(g);
          if(label!=='solo'){
            for(let i=0;i<3;i++)ballNext(g);
            if(label!=='ball'){
              ballNext(g,({married:'marry',engaged:'engage',friends:'friends'})[label]);
              ballNext(g);ballNext(g);
            }
          }
        }else{
          const place=label==='gym'||label==='pool'?label:label.startsWith('date')?'river':label==='neighbour'?'library':'market';
          enter(g,place);
          g.visit.id=other;
          if(label==='reverse')g.visit.mode='reverse';
          if(label==='neighbour'){
            const id=PAL_IDS[0];g.pals[id].n=3;
            Object.assign(g.visit,{id,turn:3,greeting:NEIGHBOURS[id].lines[3]});
          }
          if(!['gym','pool','reverse'].includes(label)){
            const d=drill(g);tryDaily(g,d.list.indexOf(d.answer));
            if(label.startsWith('date')||label==='outings'){
              eligible();
              if(label!=='outings')localDate(g);
              if(label==='date-end')chooseDate(g,1);
            }else if(!['reward','neighbour'].includes(label)){
              f.n=({listen:1,build:2,locked:3,result:4})[label]||0;
              startMeeting(g,other);
              if(['meaning','listen','build'].includes(label))changeStep(g,'test');
              if(['reply','locked','result'].includes(label))changeStep(g,'choose');
              if(label==='result'){chooseReply(g,0);changeStep(g,'response');resolveMeeting(g)}
            }
          }
        }
        redraw(false);
      };
      window.storyIssues=()=>{
        const main=document.querySelector('main'),sheet=main.querySelector('.textbox,.selection'),problems=[];
        const visible=e=>e&&e.offsetWidth&&e.offsetHeight;
        for(const el of [document.documentElement,sheet,...main.querySelectorAll('.location,.lineHead,.replyBox,.sceneMeta,.multi,.goRow,.bio,.roster,.actions,.traits,.lessonTop,.selectedGloss,.flash,.wordTile')]){
          if(visible(el)&&el.scrollWidth>el.clientWidth+1)problems.push('overflow '+(el.className||el.tagName)+' '+el.scrollWidth+'/'+el.clientWidth);
        }
        const buttons=[...main.querySelectorAll('button:not(.portrait)')].filter(visible);
        for(const [i,el] of buttons.entries()){
          const b=el.getBoundingClientRect();
          if(b.left<-.5||b.right>innerWidth+.5)problems.push('clipped '+el.dataset.do);
          if((innerWidth<=850||innerHeight<=530)&&(b.height<37||b.width<34))problems.push('small '+el.dataset.do+' '+Math.round(b.width)+'×'+Math.round(b.height));
          for(const other of buttons.slice(i+1)){
            const v=other.getBoundingClientRect();
            if(Math.min(b.right,v.right)-Math.max(b.left,v.left)>1&&Math.min(b.bottom,v.bottom)-Math.max(b.top,v.top)>1)
              problems.push('overlap '+el.dataset.do+' '+other.dataset.do);
          }
        }
        const stage=main.querySelector('.actors,.visitors,.showcase');
        if(!visible(stage)||stage.offsetHeight<120)problems.push('cast height '+stage?.offsetHeight);
        const loc=main.querySelector('.location');
        if(loc&&loc.getBoundingClientRect().bottom>stage.getBoundingClientRect().top+1)problems.push('label covers characters');
        return problems;
      };
    });
    let count=0;
    const issues=[];
    const setSize=async(width,height)=>{
      await p.setViewportSize({width,height});
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    };
    const scene=async name=>p.evaluate(n=>window.setStory(n),name);
    const shot=async label=>{
      await p.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll('main img')].map(img=>img.decode()));
      });
      await p.screenshot({path:path.join(out,label+'.jpg'),quality:83});
    };
    const tap=async(act,extra='')=>p.locator('main [data-do="'+act+'"]'+extra).first().tap();
    const sizes=[[320,568],[360,640],[390,844],[430,932],[768,1024],[568,320],[667,375],[740,360],[844,390],[932,430],[1024,768]];
    const views=['picker','picker-full','picker-resume','gym','pool','reverse','reward','neighbour','outings','chapter','meaning','listen','build','reply','locked','result','date','date-end','ball','married','friends','engaged','solo'];
    const pictures={320:['picker-resume','gym','locked','married'],390:['picker','picker-full','gym','pool','chapter','reply','date','ball','married'],568:['picker','reply','pool','ball'],844:['picker-resume','chapter','pool','date','married']};
    for(const [w,h] of sizes){
      await setSize(w,h);
      const exhaustive=allPairs&&[320,390,568,844].includes(w);
      const failures=await p.evaluate(({list,exhaustive})=>{
        const errors=[];
        const pairs=exhaustive?IDS.flatMap(a=>IDS.filter(b=>a!==b).map(b=>[a,b])):[['alex','kasia']];
        for(const label of list)for(const [player,other] of pairs){
          window.setStory(label,player,other);
          for(const issue of window.storyIssues())errors.push([label,issue,player,other]);
        }
        for(const id of IDS){
          window.setStory('picker-resume',id);
          for(const issue of window.storyIssues())errors.push(['picker-'+id,issue]);
        }
        return errors;
      },{list:views,exhaustive});
      count+=views.length*(exhaustive?30:1)+6;
      for(const row of failures)issues.push([w,...row]);
      if(snapshots)for(const name of pictures[w]||[]){await scene(name);await shot(w+'-'+name)}
    }
    assert.deepEqual(errors,[]);
    if(issues.length)console.log('First layout failures',issues.slice(0,15),'by type',[...new Set(issues.map(x=>x[2]))].slice(0,35));
    assert.equal(issues.length,0);
    for(const [w,h] of [[320,568],[390,844],[568,320],[844,390]]){
      await setSize(w,h);
      await scene('picker');await tap('pick','[data-id="maja"]');await tap('full-look');await tap('wear-next');await tap('begin');
      assert.equal(await p.evaluate(()=>game.me),'maja');
      await scene('gym');
      const n=await p.evaluate(()=>drill(game).list.indexOf(drill(game).answer));
      await tap('daily','[data-n="'+n+'"]');await tap('meet');await tap('next');
      await tap('guess','[data-n="'+await p.evaluate(()=>taskOptions(game).indexOf(meeting(game).focus))+'"]');
      await tap('choose','[data-n="1"]');await tap('next');await tap('resolve');await tap('leave');
      assert.equal(await p.evaluate(()=>game.stage),'town');
      await scene('date');await tap('date-choice','[data-n="1"]');await tap('end-day');
      assert.equal(await p.evaluate(()=>game.friends.kasia.dates),9);
      await scene('ball');await tap('ball-next','[data-item="marry"]');await tap('ball-next');await tap('ball-next');
      assert.equal(await p.evaluate(()=>game.scene.vow),'marry');
      await tap('yearbook');assert.ok(await p.locator('#sheet .yearbook').count());
      await p.locator('#sheet [data-do="close"]').first().tap();
    }
    assert.deepEqual(errors,[]);
    console.log(count+' offline layouts · picker, visits, dialogue, dates, ball and endings. Four touch playthroughs passed.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

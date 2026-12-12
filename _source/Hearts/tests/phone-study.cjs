// node Hearts/tests/phone-study.cjs [path/to/game.html] [--style]
// --style overlays the study stylesheet on an older local build.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../.qa/hearts/mobile-study');
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../../outputs/HeartsInWarsawYear.html'))).href;
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  try{
    const p=await browser.newPage({offline:true,viewport:{width:320,height:568},hasTouch:true,isMobile:true});
    p.setDefaultTimeout(4500);
    const problems=[];
    p.on('pageerror',err=>{problems.push(err.stack);console.warn(err.message)});
    p.on('request',req=>{if(/^https?:/.test(req.url()))problems.push(req.url())});
    await p.goto(url);
    if(process.argv.includes('--style'))await p.addStyleTag({path:path.resolve(__dirname,'../phone-study.css')});
    await p.evaluate(async()=>{
      await document.fonts.ready;
      Object.assign(prefs,{music:false,motion:false,autoplay:false,effects:false,translations:true});
      // Leave local game files and the player's saves untouched. Use an end-of-year
      // fixture to exercise long date counts, study history and a full album.
      window.studyFixture=()=>{
        closeSheet();
        const g=game=newGame('alex',0,13);
        g.day=358;g.partner='ola';
        const first=STORIES.ola[0];
        Object.assign(g.friends.ola,{n:5,dating:true,steady:true,love:true,home:true,dates:12,decisions:{home:0},
          history:[{day:5,title:first.title,line:first.answers[0].line,reply:first.answers[0].reply,detail:first.answers[0].action,choice:0,visit:null}]});
        g.diary=Object.keys(g.friends).concat(PAL_IDS).map(id=>({id,place:'cafe'}));
        for(const id of PAL_IDS)g.pals[id].n=3;
        g.diary.push(...JOB_IDS.map(job=>({job,place:job,wage:16})));
        g.festivals={};
        for(const [key,f] of Object.entries(FESTIVALS)){
          g.festivals[key]={day:f.season*91+1,kind:'date',id:'ola',key,choice:0};
          learn(g,COACH,f.clue);
        }
        g.diary.length=357;
        g.savedWords=[{key:'zarezerwujmy',line:vocabLine('zarezerwujmy'),id:'word',day:1,rank:0,seen:0,misses:0}];
        redraw(false);
        const fin=JSON.parse(JSON.stringify(g));
        fin.day=364;fin.stage='ending';fin.scene={id:'ola',romance:true,vow:'marry',step:6};
        archiveYear(yearbooks,fin);
      };
    });
    let count=0;
    for(const [width,height] of [[320,568],[390,844],[430,932],[568,320],[844,390]]){
      const size=width+'x'+height;
      await p.setViewportSize({width,height});
      await p.evaluate(()=>studyFixture());
      const tap=async(sel)=>p.locator(sel).first().tap();
      const act=(name,attr='')=>tap('#sheet [data-do="'+name+'"]'+attr);
      const check=async(label,save=false)=>{
        const id=size+'-'+label;
        const issues=await p.evaluate(()=>{
          const host=document.querySelector('#lookup[open]')||document.querySelector('#sheet[open]');
          if(!host)return ['Dialog closed'];
          const bad=new Set(),r=host.getBoundingClientRect();
          if(r.x<-.5||r.y<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5)bad.add('Outside screen');
          for(const node of [host,...host.querySelectorAll('.modalBody,.modalTitle,.wordOnly,.wordRelatives,.entry,.listRow,.dress,.weekStats,.sectionLine,.lessonTopRow,.courseCard,.pathRow,.studyQuestion,.lineHead,.practiceEntry,.repeatSpeaker,.repeatLesson,.practiceCheck,.practiceReply,.flash,.yearbook,.ybTabs,.ybWords,.ybFloor,.ybFriend,.ybCaption,.layoutRow,.traits,button')]){
            if(node.clientWidth&&node.scrollWidth>node.clientWidth+2)bad.add((node.className||node.id)+' overflows by '+(node.scrollWidth-node.clientWidth));
          }
          for(const node of host.querySelectorAll('.modalBody button:not(.ybThumb)')){
            const box=node.getBoundingClientRect();
            if(box.width&&(box.height<43.5||box.width<43.5))bad.add(node.dataset.do+' '+box.width.toFixed(0)+'×'+box.height.toFixed(0));
          }
          return [...bad];
        });
        if(issues.length){problems.push(id+' '+issues.join(', '));console.warn(problems.at(-1))}
        if(save&&!process.argv.includes('--no-images')&&(width===320||width===568||['journal','word','practice','details','album-photos'].includes(label)))await p.screenshot({path:path.join(out,id+'.jpg'),quality:83});
        count++;
      };
      // Simulate the software keyboard by shrinking the visible viewport.
      // Keep both the field and the sticky close button reachable.
      const keyboardHeight=width<height?Math.max(260,Math.floor(height*.51)):190;
      const keyboard=async(query,label)=>{
        const input=p.locator('#sheet input.search');
        await input.tap();
        await p.setViewportSize({width,height:keyboardHeight});
        await input.fill(query);
        await p.waitForFunction(()=>{
          const field=document.querySelector('#sheet input.search'),box=field.getBoundingClientRect();
          return field===document.activeElement&&box.top>=sheet.querySelector('.modalTitle').getBoundingClientRect().bottom-1&&box.bottom<=sheet.getBoundingClientRect().bottom&&getComputedStyle(field).fontSize==='16px';
        });
        await check(label,true);
      };
      await p.evaluate(()=>showBook());
      await check('phrases',true);
      await keyboard('w','phrase-keyboard');
      assert.ok(await p.locator('#phrases .term').count());
      await p.keyboard.press('Enter');
      assert.equal(await p.locator('#sheet .search:focus').count(),0);
      await p.setViewportSize({width,height});
      await p.evaluate(()=>showBook());
      await act('dictionary');
      await check('dictionary',true);
      assert.equal(await p.locator('#lexicon:focus').count(),0);
      await keyboard('kawe','search');
      await tap('#entries .term[data-word="kawę"]');
      await p.setViewportSize({width,height});
      await p.waitForFunction(()=>lookup.open&&lookup.getBoundingClientRect().height>190);
      await check('word',true);
      await tap('#lookup [data-do=save-term]');
      assert.equal(await p.locator('#lookup [data-do=save-term]').getAttribute('aria-pressed'),'true');
      await tap('#lookup [data-do=word-close]');
      assert.equal(await p.locator('#lexicon:focus').count(),0);
      await act('my-words');
      await check('saved',true);
      await act('review-words');
      await check('word-quiz',width===320);
      await p.evaluate(()=>showBook());
      await act('study');
      await check('journal',true);
      await act('study-prev');
      assert.match(await p.locator('.weekStats h3').innerText(),/Week 51/);
      await act('study-next');
      await act('course','[data-n="1"]');
      await check('course',true);
      await act('lesson','[data-hard]');
      await check('build',true);
      await act('tile-info');
      assert.ok(await p.locator('#lookup[open]').count());
      await tap('#lookup [data-do=word-close]');
      await p.evaluate(()=>showBook());
      await act('practice-repeat');
      await check('repeat',true);
      await act('practice-turn');
      await check('repeat-turn');
      await act('practice-compare');
      await check('repeat-compare');
      await p.evaluate(()=>showBook());
      await act('practice-start');
      await check('practice',true);
      await act('practice-hint');
      await check('practice-translation',width===320);
      for(let i=0;i<3;i++){
        const right=await p.evaluate(()=>PRACTICE_CASES[game.practice.i].right);
        await act('practice-answer','[data-n="'+right+'"]');
        await check('practice-feedback-'+i);
        await act('practice-forward');
      }
      await check('results',true);
      await p.evaluate(()=>ownProfile());
      await check('profile',true);
      await p.evaluate(()=>relationships());
      await check('friends',true);
      await act('person','[data-id="ola"]');
      assert.ok(await p.locator('#sheet .whole').count());
      await check('details',true);
      await tap('#sheet details summary');
      await check('history');
      await p.evaluate(()=>yearBookView(0));
      for(const page of ['photos','friends','work','polish','replay']){
        await act('year-page','[data-id="'+page+'"]');
        if(page==='friends')await tap('.ybFriend summary');
        await check('album-'+page,true);
      }
    }
    assert.deepEqual(problems,[]);
    console.log('Passed '+count+' study, dictionary, profile and album view checks at five phone sizes.');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

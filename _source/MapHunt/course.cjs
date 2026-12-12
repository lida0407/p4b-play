// Inspect precisely the same prompts used in the bundled game.
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const parts = ['pictures','words','actions','descriptions','time-lessons','mini-lessons','story-lessons','cases','dispatch','recipes','course'].map(file => read('src/'+file+'.js'));
const classic = read('src/base.html').split('const landmarks = ')[1].split('const townNames')[0];
if (!classic) throw Error('Missing classic landmarks');
const source = ['const landmarks = '+classic, ...parts].join('\n');
const course = vm.runInNewContext(source + `
  ({
    prompts: [...new Set([...stages.flatMap(stage => stage.clues.flatMap(clueSpeech)),
                         ...landmarks.flatMap(l => [l.pl, l.phrase])])],
    packs: Object.fromEntries([...Array.from(new Set(stages.map(s => s.pack || s.art)), key =>
      [key, stages.filter(s=>(s.pack||s.art)===key).flatMap(s=>s.clues.flatMap(clueSpeech))]),
      ['classic',landmarks.flatMap(l=>[l.pl,l.phrase])]]),
    actions: stages.slice(actionStart,descriptionStart).flatMap(({clues,title},i)=>clues.map((c,j)=>({
      stage:actionStart+i+1,title,clue:j+1,verb:c.targets[c.answer].verb,pl:c.pl,en:c.en
    }))),
    descriptions: descriptionStages.flatMap(({clues,title},i)=>clues.map((c,j)=>({
      stage:descriptionStart+i+1,title,clue:j+1,adjectives:c.adjectives.join(' '),
      gender:descriptionGenders[c.gender],prompt:c.spoken[0],pl:c.pl,en:c.en
    }))),
    times: timeStages.flatMap(({clues,title,cycle},i)=>clues.map((c,j)=>({
      stage:timeStart+i+1,title,clue:j+1,pl:c.pl,en:c.en,time:timeLabel(c.answer,cycle),why:c.why
    }))),
    minis: miniStages.flatMap(({clues,title},i)=>clues.map((c,j)=>({
      stage:miniStart+i+1,game:c.kind,title,clue:j+1,pl:c.pl,en:c.en,solution:miniSolution(c),why:c.why
    }))),
    stories: storyStages.flatMap(({clues,title,friend,keepsakes},i)=>clues.flatMap((c,j)=>
      (c.paths||[c]).map((v,b)=>({
        stage:storyStart+i+1,title,friend,turn:j+1,branch:c.paths?keepsakes[b]:'',goal:v.goal,
        pl:v.pl,en:v.en,a:v.replies[0].pl,ae:v.replies[0].en,b:v.replies[1].pl,be:v.replies[1].en,
        valid:v.fork?'Both':'A',retry:v.retry?.pl||'',help:v.retry?.en||'',why:v.why
      })))),
    missions: stages.slice(shiftStart).flatMap(({clues,title},i)=>clues.map((c,j)=>({
      stage:shiftStart+i+1,game:c.kind,title,clue:j+1,pl:c.pl,en:c.en,
      more:c.more||'',translation:c.translation||'',answer:c.result,why:c.why
    }))),
    // Count spoken forms across the numbered course only. Include alternate dialogue,
    // both clues and any voiced retries. Keep Town hunt separate.
    speechByStage: stages.map(s=>s.clues.flatMap(clueSpeech)),
    words: wordIndex, pictures: pictureCount, stages: stages.length, clueCount
  })`);
if (require.main === module) console.log(JSON.stringify(course));
module.exports = course;

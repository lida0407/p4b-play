// Optional regeneration after editing the shop audio. Uses only public clips.
// Run from Hearts after a phone build: node tools/speaking-bank.cjs path/to/index.html
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const {features}=vm.runInNewContext(read('speaking/match.js')+'\nPolishSounds');
const page=path.resolve(process.argv[2]||path.join(root,'../outputs/HeartsInWarsawPhone/index.html'));
const audio=JSON.parse(fs.readFileSync(page,'utf8').match(/, AUDIO=(\{[^\n]+?\}), SCORE=/)[1]);
const words=vm.runInNewContext(read('work.js')+'\nObject.values(JOBS).flatMap(job=>job.stock.map(row=>row[0]))');
const bank={};
for(const word of words){
  bank[word]=['word','guide'].map(id=>{
    const file=audio[id+'|'+word];
    if(!/^media\/[a-f0-9]{24}\.mp3$/.test(file))throw Error('Missing recording for '+word);
    const pcm=execFileSync('ffmpeg',['-v','error','-i',path.join(path.dirname(page),file),'-ar','16000','-ac','1','-f','f32le','pipe:1']);
    const frames=features(new Float32Array(Uint8Array.from(pcm).buffer));
    if(!frames)throw Error('No speech in '+file);
    return Buffer.from(frames.flat().map(n=>Math.round(n*127)+128)).toString('base64');
  });
}
fs.writeFileSync(path.join(root,'speaking/bank.json'),JSON.stringify(bank,null,2)+'\n');

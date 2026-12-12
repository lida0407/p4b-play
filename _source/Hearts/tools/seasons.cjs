// Run from Hearts. Crop the six illustrated panels just inside their painted seams.
const sharp=require('sharp');
require('node:fs').mkdirSync('art',{recursive:true});
(async()=>{
  for(const season of ['spring','summer','autumn','winter']){
    await sharp('art-source/city-'+season+'.png').webp({quality:92,effort:5}).toFile('art/city-'+season+'.webp');
    if(season==='winter')continue;
    const source='art-source/scenes-'+season+'.png';
    const rows=season==='spring'?[0,375,748,1145]:[0,382,763,1145];
    const names=['park','warsaw','river','tram','market','cafe'];
    for(const [i,name] of names.entries()){
      const r=Math.floor(i/2),top=rows[r]+4,left=(i%2)*687+5;
      await sharp(source).extract({left,top,width:677,height:rows[r+1]-top-4})
        .webp({quality:93,effort:5}).toFile('art/'+name+'-'+season+'.webp');
    }
  }
})().catch(err=>{console.error(err);process.exitCode=1});

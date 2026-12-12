const sharp=require('sharp');
(async()=>{
  for(const [name,ids] of [['vignettes-alex',['alex','ola']],['vignettes-bruno',['bruno','kasia']],['vignettes-leon',['leon','maja']],['postcards',['zofia','iga','franek','bolek','ewa','tadek']]]){
    const src='art-source/'+name+'.png', {width,height}=await sharp(src).metadata();
    for(let i=0;i<6;i++){
      const left=Math.round(i%3*width/3)+4,top=Math.floor(i/3)*Math.floor(height/2)+4;
      const key=ids.length===6?ids[i]:ids[Math.floor(i/3)]+(i%3);
      await sharp(src).extract({left,top,width:Math.floor(width/3)-8,height:Math.floor(height/2)-8}).webp({quality:92}).toFile('art/snap-'+key+'.webp');
    }
  }
})().catch(err=>{console.error(err);process.exit(1)});

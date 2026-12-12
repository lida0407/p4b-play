// Repack the apartment background and four illustrated recipe stages.
const sharp=require('sharp');
(async()=>{
  await sharp('art-source/kitchen.png').webp({quality:92}).toFile('art/kitchen.webp');
  const src='art-source/recipe.png', {width,height}=await sharp(src).metadata();
  for(let i=0;i<4;i++){
    const left=Math.round((i%2)*width/2)+3,top=Math.floor(i/2)*height/2+3;
    await sharp(src).extract({left,top,width:Math.floor(width/2)-6,height:Math.floor(height/2)-6}).webp({quality:91}).toFile('art/recipe'+i+'.webp');
  }
})().catch(err=>{console.error(err);process.exit(1)});

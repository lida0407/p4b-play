// Repack the living room and the square cells of the three source atlases.
const sharp=require('sharp');
require('node:fs').mkdirSync('art',{recursive:true});
(async()=>{
  if(!process.argv.includes('--night'))await sharp('art-source/salon.png').webp({quality:93}).toFile('art/salon.webp');
  for(const [name,keys] of [
    ['furnishings',['pot','plant','lamp','vinyl','chair','table'].map(s=>'decor-'+s)],
    ['after-dark',['tv','beer','cards','vinyl','tea','sky'].map(k=>'night-'+k)],
    ['dishes',['dish0','dish1','dish2','dish3','dish4','dish5']],
    ['pantry',['food-flour','food-potato','food-cheese','application','apron','parcel']]
  ]){
    if(process.argv.includes('--night')&&name!=='after-dark')continue;
    const src='art-source/'+name+'.png';
    const {width:w,height:h,hasAlpha}=await sharp(src).metadata();
    if(!['dishes','after-dark'].includes(name)&&!hasAlpha)throw Error('Missing transparent background in '+src);
    for(let i=0;i<6;i++){
      const left=Math.round(i%3*w/3)+3,top=Math.floor(i/3)*Math.floor(h/2)+3;
      await sharp(src).extract({left,top,width:Math.floor(w/3)-6,height:Math.floor(h/2)-6})
        .webp({quality:93,alphaQuality:97}).toFile('art/'+keys[i]+'.webp');
    }
  }
})().catch(err=>{console.error(err);process.exit(1)});

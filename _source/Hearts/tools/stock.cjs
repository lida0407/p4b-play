// The shop artwork comes as six regular sprite cells in three columns.
// Restrict the matte outside each product to alpha with a small soft edge.
const sharp=require('sharp');
(async()=>{
  for(const id of ['market','florist','bakery','cafe']){
    const src='art-source/stock-'+id+'.png';
    const {width:w,height:h}=await sharp(src).metadata();
    for(let i=0;i<6;i++){
      const left=Math.round(i%3*w/3),width=Math.round((i%3+1)*w/3)-left;
      const top=Math.floor(i/3)*h/2,height=h/2;
      const buf=await sharp(src).extract({left,top,width,height}).ensureAlpha().raw().toBuffer();
      if(['market','florist'].includes(id)){
        for(let j=3;j<buf.length;j+=4)buf[j]=Math.min(255,Math.max(0,(buf[j]-221)*10));
      }
      await sharp(buf,{raw:{width,height,channels:4}}).resize(352,352,{fit:'contain',background:'#0000'}).webp({quality:93,alphaQuality:96}).toFile('art/stock-'+id+i+'.webp');
    }
  }
})().catch(err=>{console.error(err);process.exit(1)});

/* Pack the six full-size drawings on each alpha sheet as individual game sprites.
   Cells can be slightly uneven, so find their extents via connected alpha pixels. */
const sharp=require('sharp');
const fs=require('node:fs');
const out='art/';
async function sheet(id,keys){
  const {data,info:{width:w,height:h}}=await sharp('art-source/'+id+'.png').raw().toBuffer({resolveWithObject:true});
  const group=new Int32Array(w*h),queue=new Int32Array(w*h), rects=[];
  let label=0;
  for(let i=0;i<w*h;i++){
    if(data[i*4+3]<115||group[i])continue;
    let left=w,top=h,right=0,bottom=0,n=1;
    group[i]=++label;queue[0]=i;
    for(let j=0;j<n;j++){
      const p=queue[j],x=p%w,y=Math.floor(p/w);
      left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
      for(const q of [p-w,p+w,p-1,p+1])if(q>=0&&q<w*h&&!group[q]&&data[4*q+3]>=115){
        group[q]=label;queue[n++]=q;
      }
    }
    if(n>w*h/50)rects.push({left,top,right,bottom,label});
  }
  rects.sort((a,b)=>Math.abs(a.top-b.top)>h/6?a.top-b.top:a.left-b.left);
  console.log(id,rects.map(({left,top,right,bottom})=>[left,top,right,bottom]));
  if(rects.length!==6)throw Error(id);
  for(const [i,r] of rects.entries()){
    const top=Math.max(r.top-3,0),left=Math.max(r.left-3,0);
    const width=Math.min(w,r.right+4)-left,height=Math.min(h,r.bottom+2)-top;
    const raw=Buffer.alloc(width*height*4);
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const p=(top+y)*w+left+x,q=(y*width+x)*4;
      if(group[p]&&group[p]!==r.label)continue;
      raw.writeUInt32LE(data.readUInt32LE(p*4),q);
    }
    await sharp(raw,{raw:{width,height,channels:4}}).webp({quality:94,alphaQuality:94,effort:5}).toFile(out+(keys?keys[i]:id.split('-')[0]+(id.endsWith('-more')?i+6:i))+'.webp');
  }
}
(async()=>{
  if(process.argv.includes('--standing')||process.argv.includes('--year')){
    for(const id of ['alex','ola','bruno','kasia','leon','maja']){
      if(fs.existsSync('art-source/'+id+'-standing.png'))await sheet(id+'-standing',Array.from({length:6},(_,i)=>'body-'+id+i));
    }
    if(process.argv.includes('--standing'))return;
  }
  if(process.argv.includes('--year')){
    await sharp('art-source/town.png').webp({quality:93}).toFile(out+'town.webp');
    for(const id of ['alex','ola','bruno','kasia','leon','maja']){
      await sheet(id+'-full',Array.from({length:6},(_,i)=>'walk-'+id+i));
    }
    if(fs.existsSync('art-source/neighbors.png'))await sheet('neighbors',['zofia','iga','franek','bolek','ewa','tadek'].map(k=>'walk-'+k));
    for(const [i,names] of [['home','florist','bakery'],['library','shop','cinema'],['bistro','gym','pool']].entries()){
      const src='art-source/places'+i+'.png';
      if(!fs.existsSync(src))continue;
      const {width,height}=await sharp(src).metadata();
      const bounds=[0,Math.round(height/3),Math.round(2*height/3),height];
      for(const [j,key] of names.entries()){
        await sharp(src).extract({top:bounds[j]+5,left:0,width,height:bounds[j+1]-bounds[j]-10}).webp({quality:92}).toFile(out+key+'.webp');
      }
    }
    return;
  }

  for(const key of ['alex','ola','bruno','kasia','leon','maja']){if(!process.argv.includes('--extra'))await sheet(key); if(fs.existsSync('art-source/'+key+'-more.png'))await sheet(key+'-more');}
  if(process.argv.includes('--extra'))return; for(const key of ['warsaw','cafe','tram','park','hall','market','river']){
    const file='art-source/'+key+'.png';
    if(fs.existsSync(file))await sharp(file).webp({quality:90}).toFile(out+key+'.webp');
  }
})().catch(err=>{console.error(err);process.exitCode=1});

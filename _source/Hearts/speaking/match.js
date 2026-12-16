// Small, closed vocabulary sound matcher. This estimates acoustic similarity,
// not a phoneme grade. All audio stays in memory. Inputs are mono 16 kHz.
const PolishSounds=(()=>{
  const N=512,bands=26,coeffs=12,hop=160;
  const windowing=Array.from({length:400},(_,i)=>.54-.46*Math.cos(2*Math.PI*i/399));
  const edges=Array.from({length:bands+2},(_,i)=>Math.round(700*(Math.pow(11,i/(bands+1))-1)*N/16000));
  const cosine=Array.from({length:coeffs},(_,c)=>Array.from({length:bands},(_,i)=>Math.cos(Math.PI*(c+1)*(i+.5)/bands)));
  const twiddle=Array.from({length:N/2},(_,i)=>[Math.cos(-2*Math.PI*i/N),Math.sin(-2*Math.PI*i/N)]);
  function spectrum(x){
    const y=new Float32Array(N);
    for(let i=1,j=0;i<N;i++){
      let m=N>>1;while(j&m){j^=m;m>>=1}j^=m;
      if(j>i){const value=x[i];x[i]=x[j];x[j]=value}
    }
    for(let size=2;size<=N;size*=2){
      const half=size/2;
      for(let base=0;base<N;base+=size)for(let k=0;k<half;k++){
        const a=base+k,b=a+half,[c,s]=twiddle[k*N/size];
        const re=c*x[b]-s*y[b],im=s*x[b]+c*y[b];
        x[b]=x[a]-re;y[b]=y[a]-im;x[a]+=re;y[a]+=im;
      }
    }
    for(let i=0;i<N/2;i++)x[i]=x[i]*x[i]+y[i]*y[i];
  }
  function features(samples){
    const frames=[],power=[];
    for(let i=0;i+400<=samples.length;i+=hop){
      let e=0;
      for(let j=i;j<i+400;j++)e+=samples[j]**2;
      power.push(e/400);
    }
    const peak=Math.max(0,...power);
    if(!(peak>0.00005))return null;
    const start=power.findIndex(e=>e>peak*.006);
    let end=power.length-1;
    while(end>start&&power[end]<=peak*.006)end--;
    if(end-start<10||end-start>195)return null;
    const x=new Float32Array(N);
    for(let i=Math.max(0,start-3);i<=Math.min(power.length-1,end+3);i++){
      x.fill(0);
      for(let j=0;j<400;j++){
        const k=i*hop+j;
        x[j]=(samples[k]-.97*(samples[k-1]||0))*windowing[j];
      }
      spectrum(x);
      const log=[];
      for(let j=0;j<bands;j++){
        const a=edges[j],b=edges[j+1],c=edges[j+2];
        let energy=0;
        for(let k=a;k<c;k++)energy+=x[k]*(k<b?(k-a)/(b-a):(c-k)/(c-b));
        log.push(Math.log(energy/peak+.0001));
      }
      const v=cosine.map(row=>row.reduce((sum,c,j)=>sum+c*log[j],0));
      frames.push(v);
    }
    const mean=frames[0].map((_,j)=>frames.reduce((s,v)=>s+v[j],0)/frames.length);
    return frames.map((v,i)=>{
      const vec=v.map((x,j)=>(x-mean[j]*.8)/(j<2?1.6:1));
      vec.push(4*Math.log(power[Math.max(0,start-3)+i]/peak+.01)+9);
      const norm=Math.hypot(...vec)||1;
      return vec.map(x=>x/norm);
    });
  }
  // Dynamic time warping lets a learner speak at their own pace.
  function distance(a,b){
    if(!a||!b)return Infinity;
    const n=a.length,m=b.length;
    let prev=new Float32Array(m+1).fill(Infinity),next=prev.slice();
    prev[0]=0;
    for(let i=1;i<=n;i++){
      const u=a[i-1];
      for(let j=1;j<=m;j++){
        const v=b[j-1];
        let d=1;
        for(let k=0;k<u.length;k++)d-=u[k]*v[k];
        next[j]=Math.min(prev[j-1]+2*d,Math.min(prev[j],next[j-1])+d+.075);
      }
      const swap=prev;prev=next;next=swap;next[0]=Infinity;
    }
    return prev[m]/(n+m)+.08*Math.abs(Math.log(n/m));
  }
  // The bundled templates are quantized features from two existing Polish
  // recordings per word. They never contain a learner's voice.
  function unpack(bank){
    return Object.entries(bank).map(([word,rows])=>[word,rows.map(row=>{
      const bytes=atob(row),out=[];
      for(let i=0;i<bytes.length;i+=13)
        out.push(Array.from({length:13},(_,j)=>(bytes.charCodeAt(i+j)-128)/127));
      return out;
    })]);
  }
  function check(samples,word,bank){
    const query=features(samples);
    if(!query)return {kind:'unclear'};
    const ranked=bank.map(([key,refs])=>({key,d:Math.min(...refs.map(ref=>distance(query,ref)))}))
      .sort((a,b)=>a.d-b.d);
    const [first,second]=ranked;
    if(!first||!second||!(first.d<.575))return {kind:'unclear'};
    const clear=first.d<.49&&second.d-first.d>=.025;
    if(first.key===word)return {kind:clear?'strong':'close'};
    // Never pay for a confident match to a different word.
    return clear?{kind:'different',heard:first.key}:{kind:'unclear'};
  }
  return {features,distance,unpack,check};
})();

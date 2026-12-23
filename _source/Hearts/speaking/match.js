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
  function features(samples,phrase=false){
    const frames=[],power=[];
    for(let i=0;i+400<=samples.length;i+=hop){
      let e=0;
      for(let j=i;j<i+400;j++)e+=samples[j]**2;
      power.push(e/400);
    }
    // Estimate the room level from quiet frames. Use a sustained peak so
    // a tap on Stop cannot drown out quiet speech or extend its duration.
    if(power.length<11)return null;
    const sorted=power.slice().sort((a,b)=>a-b);
    const floor=sorted[Math.floor(sorted.length*.15)],peak=sorted[sorted.length-6];
    if(!(peak>Math.max(.000001,3*floor)))return null;
    const gate=Math.max(peak*.006,2.6*floor);
    let best=null,span=null;
    for(let i=0;i<power.length;i++){
      if(power[i]<=gate)continue;
      if(!span||i-span.end>(phrase?91:45))span={start:i,end:i,count:0};
      span.end=i;span.count++;
      if(!best||span.count>best.count)best=span;
    }
    if(!best||best.count<9)return null;
    const {start,end}=best;
    if(end-start<10||end-start>(phrase?660:235))return null;
    const x=new Float32Array(N),active=[];
    let broad=0;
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
      if(power[i]>.09*peak){
        active.push(v);
        let bandPeak=0,total=0;
        for(let k=0;k<N/2;k++){
          total+=x[k];
          if(k>=2)bandPeak=Math.max(bandPeak,x[k]+x[k-1]+x[k-2]);
        }
        if(bandPeak<.9*total)broad++;
      }
    }
    // A steady tone concentrates its energy in one frequency. A burst
    // of hiss spans many frequencies but its spectral shape barely moves.
    if(broad<active.length*.25)return null;
    let movement=0;
    for(let j=0;j<coeffs;j++){
      const avg=active.reduce((a,v)=>a+v[j],0)/active.length;
      for(const v of active)movement+=(v[j]-avg)**2;
    }
    if(movement<90*active.length)return null;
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
    const ranked=bank.map(([key,refs])=>({key,refs,d:Infinity}));
    function compare(frames,penalty){
      if(!frames)return;
      for(const row of ranked)for(const ref of row.refs)
        row.d=Math.min(row.d,distance(frames,ref)+penalty);
      ranked.sort((a,b)=>a.d-b.d);
    }
    compare(query,0);
    // For less familiar voices try a slightly higher and lower register.
    // Compare every word equally and prefer the original signal on ties.
    if(ranked[0]?.d>.34){
      for(const rate of [.88,1.14]){
        const shifted=new Float32Array(Math.floor((samples.length-1)/rate));
        for(let i=0;i<shifted.length;i++){
          const pos=i*rate,j=Math.floor(pos);
          shifted[i]=samples[j]+(samples[j+1]-samples[j])*(pos-j);
        }
        compare(features(shifted),.012);
      }
    }
    const [first,second]=ranked;
    if(!first||!second||!(first.d<.625))return {kind:'unclear'};
    const clear=first.d<.49&&second.d-first.d>=.025;
    if(first.key===word)return {kind:clear?'strong':'close'};
    // Give partial credit for a near tie, never for a clear different word.
    if(!clear&&second.key===word&&second.d<.59&&second.d-first.d<.025)
      return {kind:'close'};
    return clear?{kind:'different',heard:first.key}:{kind:'unclear'};
  }
  // Match a whole reply against three recordings. Averaging neighbouring frames
  // lets us compare long phrases on a phone without storing a learner recording.
  function phraseFrames(samples){
    const a=features(samples,true)
    if(!a||a.length<30)return null
    const frames=[]
    for(let i=0;i<a.length;i+=3){
      const triple=a.slice(i,i+3)
      const row=triple[0].map((_,k)=>triple.reduce((sum,v)=>sum+v[k],0))
      const norm=Math.hypot(...row)||1
      frames.push(row.map(v=>v/norm))
    }
    return frames
  }
  function phrase(samples,{options,others}){
    const frames=phraseFrames(samples)
    if(!frames||options.length!==3)return {kind:'unclear'}
    const scores=options.map(([text,refs])=>({text,refs,score:Infinity}))
    const variations=[]
    function take(a,penalty){
      if(!a)return
      variations.push([a,penalty])
      for(const row of scores)for(const r of row.refs){
        const ratio=a.length/r.length
        if(ratio<.46||ratio>2.65)continue
        row.score=Math.min(row.score,distance(a,r)+penalty)
      }
      scores.sort((a,b)=>a.score-b.score)
    }
    take(frames,0)
    if(scores[0].score>.29){
      for(const factor of [.91,1.10,.82,1.21]){
        const alt=new Float32Array(Math.floor((samples.length-1)/factor))
        for(let i=0;i<alt.length;i++){
          const pos=i*factor,a=Math.floor(pos)
          alt[i]=samples[a]+(samples[a+1]-samples[a])*(pos-a)
        }
        take(phraseFrames(alt),.012)
      }
    }
    const [first,second]=scores,margin=second.score-first.score
    if(first.score>=.485||margin<(first.score>.39?.075:.034))return {kind:'unclear'}
    // A best-of-three guess is misleading if a *different* sentence fits much better.
    // Reject unrelated speech without forcing a tight threshold on slower speakers.
    if(first.score>.235){
      for(const [,refs] of others)for(const r of refs)for(const [v,penalty] of variations){
        const ratio=v.length/r.length
        if(ratio<.46||ratio>2.65)continue
        if(distance(v,r)+penalty<first.score+(first.score>.425?.012:-.032))return {kind:'unclear'}
      }
    }
    return {heard:first.text,kind:first.score<.35&&margin>=.073?'strong':'close'}
  }
  return {features,distance,unpack,check,phraseFrames,phrase};
})();

// Standalone microphone helper. No storage, network requests or game state.
// A recording owns its stream until stop/cancel. The caller owns the returned PCM.
const PolishMic=(()=>{
  const available=()=>!!(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.AudioContext);
  const processor=`class WordInput extends AudioWorkletProcessor{
    process(inputs){
      const samples=inputs[0]?.[0];
      if(samples)this.port.postMessage(samples);
      return true;
    }
  }
  registerProcessor('word-input',WordInput);`;
  async function connect(ctx,onSamples){
    if(ctx.audioWorklet&&window.AudioWorkletNode){
      const url=URL.createObjectURL(new Blob([processor],{type:'text/javascript'}));
      try{
        await ctx.audioWorklet.addModule(url);
        const node=new AudioWorkletNode(ctx,'word-input',{channelCount:1,channelCountMode:'explicit'});
        node.port.onmessage=e=>onSamples(e.data);
        return node;
      }catch(error){if(!ctx.createScriptProcessor)throw error}
      finally{URL.revokeObjectURL(url)}
    }
    // Older WebViews may not run worklets. Leave the output buffer silent.
    const node=ctx.createScriptProcessor(1024,1,1);
    node.onaudioprocess=e=>onSamples(e.inputBuffer.getChannelData(0));
    return node;
  }
  function capture({onReady,onLevel,onFinish,onError,seconds=3.5}){
    let ctx,stream,source,node,pcm,timer,used=0,ended=false;
    const stopTracks=s=>s?.getTracks().forEach(t=>t.stop());
    function dispose(){
      ended=true;clearTimeout(timer);
      if(node?.port){node.port.onmessage=null;node.port.close()}
      else if(node)node.onaudioprocess=null;
      source?.disconnect();node?.disconnect();stopTracks(stream);
      ctx?.close().catch(()=>{});
    }
    function fail(error){
      if(ended)return;
      dispose();onError(error.name||'Unavailable');
    }
    function stop(){
      if(ended)return;
      dispose();
      if(used<.12*ctx.sampleRate){onError('TooShort');return}
      // Box-filter to 16 kHz for both matching and playback.
      const stride=ctx.sampleRate/16000,out=new Float32Array(Math.floor(used/stride));
      for(let i=0;i<out.length;i++){
        const start=Math.floor(i*stride),end=Math.max(start+1,Math.floor((i+1)*stride));
        let sum=0;
        for(let j=start;j<end;j++)sum+=pcm[j];
        out[i]=sum/(end-start);
      }
      onFinish(out);
    }
    function receive(input){
      if(ended||!pcm)return;
      const slice=input.subarray(0,pcm.length-used);
      pcm.set(slice,used);used+=slice.length;
      let energy=0;
      for(const x of slice)energy+=x*x;
      onLevel(Math.min(1,Math.sqrt(energy/slice.length)*10),used/pcm.length);
      if(used===pcm.length)stop();
    }
    async function start(){
      try{
        ctx=new AudioContext();
        const ready=ctx.resume().catch(()=>{});
        timer=setTimeout(()=>fail({name:'Timeout'}),20000);
        const access=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false});
        if(ended){stopTracks(access);return}
        stream=access;
        stream.getAudioTracks()[0].onended=()=>fail({name:'Disconnected'});
        await ready;
        if(ended)return;
        if(ctx.state!=='running')await ctx.resume();
        if(ended)return;
        const input=await connect(ctx,receive);
        if(ended){input.port?.close();input.disconnect();return}
        const limit=Math.min(7,Math.max(1,seconds));
        node=input;pcm=new Float32Array(Math.round(ctx.sampleRate*limit));
        source=ctx.createMediaStreamSource(stream);source.connect(node);node.connect(ctx.destination);
        clearTimeout(timer);timer=setTimeout(stop,Math.round(limit*1000)+500);onReady();
      }catch(error){fail(error)}
    }
    queueMicrotask(()=>{if(!ended)start()});
    return {stop,cancel(){if(!ended)dispose()}};
  }
  function playback(samples,done){
    const ctx=new AudioContext(),buffer=ctx.createBuffer(1,samples.length,16000);
    buffer.copyToChannel(samples,0);
    const node=ctx.createBufferSource();node.buffer=buffer;node.connect(ctx.destination);
    let stopped=false;
    const stop=()=>{
      if(stopped)return;
      stopped=true;node.onended=null;node.disconnect();ctx.close().catch(()=>{});
    };
    node.onended=()=>{stop();done()};
    ctx.resume().catch(()=>{stop();done()});node.start();
    return stop;
  }
  return {available,capture,playback};
})();

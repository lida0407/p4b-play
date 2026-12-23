#!/usr/bin/env node
// Serve only this build's start page and approved, content-addressed recordings
// and paintings. There is no save upload, directory listing or external relay.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const http=require('node:http'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=__filename.endsWith('.command')?__dirname:path.resolve(__dirname,'../../outputs/HeartsInWarsawPhone');
const local=process.argv.includes('--local');
const network=Object.entries(os.networkInterfaces()).flatMap(([name,rows])=>rows.map(r=>({...r,name})));
const addr=network.filter(r=>!r.internal&&r.family==='IPv4'&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(r.address))
 .sort((a,b)=>Number(!/^en\d+$/.test(a.name))-Number(!/^en\d+$/.test(b.name)))[0]?.address;
const host=local?'127.0.0.1':addr;
if(!host){console.error('Join your home Wi-Fi and open the launcher again.');process.exit(1)}
const prefix='/'+crypto.randomBytes(12).toString('base64url')+'/';
const index=fs.readFileSync(path.join(root,'index.html')),zipped=zlib.gzipSync(index);
const allowed=new Set(index.toString().match(/media\/[a-f0-9]{24}\.(?:webp|mp3|js)/g));
const server=http.createServer((req,res)=>{
  const finish=status=>{res.writeHead(status);res.end()};
  if(!['GET','HEAD'].includes(req.method))return finish(405);
  if(req.headers.host!==host+':'+server.address().port||!req.url.startsWith(prefix))return finish(404);
  const name=req.url.slice(prefix.length);
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  if(name===''||name==='index.html'){
    const gzip=/\bgzip\b/.test(req.headers['accept-encoding']||'');
    if(gzip)res.setHeader('Content-Encoding','gzip');
    const page=gzip?zipped:index;
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':page.length,
      'Cache-Control':'no-store','Vary':'Accept-Encoding'});
    return res.end(page);
  }
  if(!allowed.has(name))return finish(404);
  const file=path.join(root,name);
  fs.stat(file,(err,stat)=>{
    if(err||!stat.isFile())return finish(404);
    const size=stat.size,range=req.headers.range;
    let start=0,end=size-1;
    if(range){
      const parts=/^bytes=(\d*)-(\d*)$/.exec(range);
      if(!parts||!(parts[1]||parts[2]))return finish(416);
      if(parts[1]){
        start=Number(parts[1]);
        if(parts[2])end=Math.min(end,Number(parts[2]));
      }else start=Math.max(0,size-Number(parts[2]));
      if(start>end){res.setHeader('Content-Range','bytes */'+size);return finish(416)}
      res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
    }
    res.writeHead(range?206:200,{'Accept-Ranges':'bytes','Content-Length':end-start+1,
      'Content-Type':name.endsWith('.mp3')?'audio/mpeg':name.endsWith('.js')?'text/javascript; charset=utf-8':'image/webp','Cache-Control':'private, max-age=86400'});
    if(req.method==='HEAD')return res.end();
    const stream=fs.createReadStream(file,{start,end});
    stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  });
});
server.on('error',err=>{
  console.error(err.code==='EADDRINUSE'?'The phone launcher is already running on port 44152. Check the original window.':err.message);
  process.exitCode=1;
});
server.listen(local?0:44152,host,()=>{
  const url='http://'+host+':'+server.address().port+prefix;
  console.log('\nHearts in Warsaw  ·  Phone play\n\n'+url+'\n');
  if(!local){
    console.log('Use the same trusted Wi-Fi. Open the link in your phone browser.');
    try{
      const qr=require(path.resolve(process.execPath,'../../lib/node_modules/npm/node_modules/qrcode-terminal'));
      qr.generate(url,{small:true});
    }catch{ /* The link works with or without npm's QR helper. */ }
    console.log('Keep this window open while you play. Press Control-C to stop.');
    console.log('Use the same phone browser and Mac network address to resume.\n');
  }
});

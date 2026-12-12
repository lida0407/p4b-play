const {createServer}=require('node:http'), fs=require('node:fs'),path=require('node:path');
const types={json:'application/json',html:'text/html; charset=utf-8',webp:'image/webp'};
const server=createServer((req,res)=>{
 let f=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
 if(!/^[a-z0-9.\/-]+$/i.test(f)||f.includes('..')||!fs.existsSync('dist/'+f)){res.writeHead(404);res.end();return}
 res.setHeader('content-type',types[f.split('.').pop()]);fs.createReadStream('dist/'+f).pipe(res);
}).listen(0,'127.0.0.1',()=>{
 let url='http://127.0.0.1:'+server.address().port+'/';
 const child=require('child_process').spawn(process.execPath,[process.argv[2]||'tests/browser.cjs',url],{stdio:'inherit'});
 child.on('exit',code=>{server.close();process.exitCode=code});
})

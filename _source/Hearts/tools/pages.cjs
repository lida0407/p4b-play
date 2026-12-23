// Refresh only the playable files in an existing p4b-play Pages checkout.
// Keep assets for older cached pages and the shared arcade cover images.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const target=process.argv[2];
if(!target)throw Error('Usage: node tools/pages.cjs /path/to/p4b-play');
const lobby=path.resolve(target,'index.html'),dest=path.resolve(target,'heart');
const shell=fs.readFileSync(lobby,'utf8');
const embed=/frame\.src='heart\/index\.html\?v=[-\w]+'/g;
if(shell.match(embed)?.length!==1)throw Error('Expected one Heart of Warsaw embed in arcade index.html');
// Build in isolation so a local illustrated edition cannot leak into Pages.
const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'hearts-pages-'));
try{
  execFileSync(process.execPath,[path.join(__dirname,'build.cjs'),'--phone','--asset-map'],{
    stdio:'inherit',env:{...process.env,HEARTS_BUILD_DIR:temp}
  });
  const src=path.join(temp,'HeartsInWarsawPhone');
  const html=fs.readFileSync(path.join(src,'index.html'),'utf8');
  if(fs.readFileSync(path.join(temp,'HeartsMedia.json'),'utf8').includes('art/romance-'))throw Error('Local illustration found');
  if(html.includes('const PRIVATE_STORIES=')||!html.includes('const ARRIVALS=')||!html.includes('profile-switch'))throw Error('Incorrect public edition');
  const digest=data=>crypto.createHash('sha256').update(data).digest('hex');
  const assets=new Set(html.match(/media\/[\da-f]{24}\.(?:webp|mp3|js)/g));
  if(!assets.size||!html.includes('city-spring')||!html.includes("const SAVE='p4b.hearts.1'")||!html.includes("const LEGACY_SAVE='hearts-in-warsaw-year-v1'"))throw Error('Unexpected game bundle');
  fs.mkdirSync(path.join(dest,'media'),{recursive:true});
  for(const f of assets){
    const from=path.join(src,f),to=path.join(dest,f);
    const bytes=fs.readFileSync(from);
    if(!f.includes(digest(bytes).slice(0,24)))throw Error('Bad content hash '+f);
    if(fs.existsSync(to)){
      if(!fs.readFileSync(to).equals(bytes))throw Error('Existing file with different content '+f);
    }else fs.copyFileSync(from,to,fs.constants.COPYFILE_EXCL);
  }
  const tag=digest(html).slice(0,12);
  fs.writeFileSync(path.join(dest,'index.html'),html);
  const newFrame="frame.src='heart/index.html?v="+tag+"'";
  fs.writeFileSync(lobby,shell.replace(embed,newFrame));
  const dashboard=path.resolve(target,'_source/MapHunt/src/dashboard.html');
  if(fs.existsSync(dashboard)){
    const template=fs.readFileSync(dashboard,'utf8');
    if(template.match(embed)?.length===1)fs.writeFileSync(dashboard,template.replace(embed,newFrame));
  }
  // The mapping lets the source rebuild Pages and the standalone edition without
  // a second tree of binary files. Never copy a launcher or key to Pages.
  const project=path.resolve(target,'_source/Hearts');
  fs.mkdirSync(project,{recursive:true});
  fs.copyFileSync(path.resolve(src,'../HeartsMedia.json'),path.join(project,'media.json'));
  console.log(assets.size,'checked files. Heart of Warsaw release',tag);
}finally{fs.rmSync(temp,{recursive:true,force:true})}

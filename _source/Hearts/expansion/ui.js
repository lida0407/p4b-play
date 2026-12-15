// Resolve shared poses and lines lazily in both the phone and offline banks.
// Never duplicate an embedded picture or recording just to give it another key.
function addMediaRef(bank,key,source){
  if(!Object.hasOwn(bank,source))throw Error('Missing media '+source);
  Object.defineProperty(bank,key,{get:()=>bank[source]});
}
for(const [key,source] of Object.entries(VOICE_REFS))addMediaRef(AUDIO,key,source);
const arrivalFur={roza:'#d56635',nika:'#d4d7e5',daria:'#945d45',jagna:'#cb945f',witek:'#9094a3',pola:'#fff4dc',anka:'#cf663d',felek:'#df934a',nina:'#d59f65',lila:'#e7d0ac',
  radek:'#a5adb8',maks:'#a7a4a1',tola:'#593936',mila:'#914323',klara:'#fffaf3',olek:'#e2a04b'};
const arrivalHints={
  roza:'A red rose and a record for the last dance.',nika:'Hunts for records and collects cameras.',
  daria:'Carries a map and a bottle of water on every crossing.',jagna:'Grows her own mint for tea with honey.',
  witek:'A record to play after closing, or tea and a book.',pola:'A star chart, a camera and a clear sky.',
  anka:'Likes to stay active and take breaks by the water.',felek:'Always ready to try a new flavour.',
  nina:'Collects postcards and plans new cycling routes.',lila:'Likes to read over a pot of tea.',
  radek:'A camera and a map go on every crossing.',maks:'Tastes the honey before making a new batch.',
  tola:'Plays records while the tea brews.',mila:'Collects pictures, postcards and drawing supplies.',
  klara:'Looks for a spot to plant a garden.',olek:'Likes a song, a story and a warm drink.'
};
for(const [id,source] of Object.entries(ARRIVALS)){
  const [color,model,,,likes,frame]=NEW_PROFILES[id];
  FRAMES[id]=[frame,...FRAMES[model].slice(1,3),color,arrivalFur[id],source.species==='dog'?'spaniel':source.species];
  BAG_TASTES[id]=[likes,arrivalHints[id],source.name+' makes room for you. “You remembered!”','Maybe we could try something else next time.'];
  // The first three slots keep the established day, summer and ball order.
  const summer=source.ball?id+'-summer':'seasonal-'+id+'-summer';
  const ball=source.ball?id+'-ball':'seasonal-'+id+'-ball';
  const outfits=[id+'-fullBody',summer,ball,id+'-gym-front',id+'-pool-front','seasonal-'+id+'-winter'];
  if(NEIGHBOURS[id]){
    addMediaRef(ASSETS,'walk-'+id,'map-'+id+'-day');
    addMediaRef(ASSETS,'snap-'+id,'scenes-'+id+'-work');
  }else{
    for(let i=0;i<6;i++){
      addMediaRef(ASSETS,'body-'+id+i,outfits[i]);
      addMediaRef(ASSETS,'walk-'+id+i,'map-'+id+'-'+(i===2?'ball':i===1||i===4?'summer':'day'));
    }
    for(let look=0;look<3;look++)for(let mood=0;mood<4;mood++){
      const face=['neutral','laugh','thinking','blush'][mood];
      addMediaRef(ASSETS,id+outfitPose(look,mood),'portraits-'+id+'-'+face);
    }
    ['work','warsaw','after-hours'].forEach((kind,i)=>addMediaRef(ASSETS,'snap-'+id+i,'scenes-'+id+'-'+kind));
  }
}

// Visitors still meet their scheduled contact. Browsing the wardrobe never
// changes that contact or advances the day.
const sportSessions={
  gym:[
    ['Dance warm-up',1,'You put on a tango and follow the beat through a gentle warm-up.'],
    ['Free weights',3,'You ask about the free weights and get the bench by the window.'],
    ['Stretch break',4,'You take a break on the mats and listen to the rain on the skylight.']
  ],
  pool:[
    ['Easy swim',0,'You take the quiet lane for a few slow lengths.'],
    ['Goggle drill',3,'You check your goggles and follow the blue line along the bottom.'],
    ['Sprint finish',5,'You touch the wall and turn for one last fast length.']
  ]
};
storyPack.venueArt=(id,key)=>CAST[id]&&sportSessions[key]?id+'-'+key+'-front':null;
storyPack.sportLink=(id,key,label='Activities')=>sportSessions[key]?
  button('sport-view',label,null,'soft slim sportLink','data-id="'+id+'" data-item="'+key+'"'):'';
function sportsWardrobe(id,key){
  const pos=IDS.indexOf(id),name=CAST[id].name;
  const visit=game?.stage==='visit'&&game.visit.key===key?game.visit:null;
  const action=(who,venue)=>'data-id="'+who+'" data-item="'+venue+'"';
  const step=i=>action(IDS[(pos+i+IDS.length)%IDS.length],key);
  const tab=k=>button('sport-view',PLACES[k][0],null,'soft',action(id,k)+' aria-pressed="'+(k===key)+'"');
  const card=side=>'<figure><img data-art="'+id+'-'+key+'-'+side+'" alt="'+name+' · '+key+' · '+side+'"><figcaption>'+ (side==='front'?'Front':'Back')+'</figcaption></figure>';
  const items=sportSessions[key],selected=items[visit?.sport];
  let activity='';
  if(visit&&id===game.me){
    activity=storyPack.groupLink(game)+'<div class="sportOptions">'+items.map(([label],i)=>button('sport-try',label,null,'soft slim',
      action(id,key)+' data-n="'+i+'" aria-pressed="'+(i===visit.sport)+'"')).join('')+'</div>';
    if(selected)activity+='<p>'+selected[2]+'</p>'+flash(COACH,CITY_LINES[key][selected[1]]);
    else activity+='<small>Choose an activity to add a Polish phrase to your phrasebook.</small>';
  }else if(visit)activity=button('sport-view','Train as '+CAST[game.me].name,null,'soft',action(game.me,key));
  modal('Gym & pool','<div class="sportBook"><div class="sportTabs">'+tab('gym')+tab('pool')+'</div>'+
    '<div class="sportNames">'+round('sport-view','Previous character','back',step(-1))+
    '<strong>'+name+'</strong>'+round('sport-view','Next character','next',step(1))+'</div>'+
    '<div class="sportPair '+key+'">'+card('front')+card('back')+'</div>'+activity+'</div>');
}
storyPack.sportAction=el=>{
  const {do:act,item:key,id,n}=el.dataset;
  if(act!=='sport-view'&&act!=='sport-try')return false;
  if(!IDS.includes(id)||!sportSessions[key])return true;
  if(act==='sport-try'){
    if(game?.stage!=='visit'||game.visit.key!==key||game.me!==id||!sportSessions[key][n])return true;
    const line=CITY_LINES[key][sportSessions[key][n][1]];
    game.visit.sport=Number(n);
    learn(game,COACH,line);storeGame();
    sportsWardrobe(id,key);say(COACH,line,false,true);
    sheet.querySelector('.sportOptions [aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  }else sportsWardrobe(id,key);
  return true;
};

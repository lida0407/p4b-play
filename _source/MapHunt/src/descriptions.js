// The lexicon is deliberately limited to singular nouns and regular adjectives
// already in the 500-word collection. Index 0/1/2 is masculine/feminine/neuter.
const descriptionNouns = {
  mug:['kubek',0], hat:['czapka',1], umbrella:['parasol',0], ball:['piłka',1],
  shirt:['koszula',1], gift:['prezent',0], bag:['torba',1], towel:['ręcznik',0],
  scarf:['szalik',0], chair:['krzesło',2], dress:['sukienka',1], tee:['koszulka',1],
  sweater:['sweter',0], jacket:['kurtka',1], spoon:['łyżka',1], pen:['długopis',0],
  tower:['wieża',1], house:['dom',0], tree:['drzewo',2], shelf:['półka',1],
  table:['stół',0], train:['pociąg',0], coffee:['kawa',1], milk:['mleko',2],
  water:['woda',1], tea:['herbata',1], soup:['zupa',1], drink:['napój',0],
  pack:['plecak',0], suitcase:['walizka',1], bucket:['wiaderko',2], bed:['łóżko',2],
  window:['okno',2]
};
const descriptionGenders = ['masculine','feminine','neuter'];
const featurePairs = {
  size:['duży','mały'], length:['długi','krótki'], height:['wysoki','niski'],
  heat:['gorący','zimny'], wet:['mokry','suchy'], weight:['ciężki','lekki']
};
function adjectiveForm(base,gender,wear=false) {
  if (gender===0) return base;
  const stem=base.slice(0,-1);
  if (gender===1) return stem+(wear?'ą':'a');
  return stem+(base.endsWith('ki')?'ie':'e');
}
function descriptionText(item,adjectives,wear=false) {
  const [noun,gender]=descriptionNouns[item];
  const head=wear && gender===1 ? noun.slice(0,-1)+'ę' : noun;
  const adjective=adjectives.map(a=>adjectiveForm(a,gender,wear)).join(' ');
  const phrase=adjective+' '+head;
  const pl=wear ? 'Załóż '+phrase+'.' : phrase[0].toUpperCase()+phrase.slice(1);
  const meaning=adjectives.concat(noun).map(w=>{
    if (w==='wysoki' && (item==='house'||item==='tree'||item==='tower')) return 'tall';
    if (w==='niski' && (item==='tree'||item==='tower')) return 'short';
    if (w==='parasol') return 'umbrella';
    if (w==='czapka') return 'hat';
    return mapWords.get(w).en;
  }).join(' ');
  return {adjectives,adjective,phrase,pl,en:wear?'Put on the '+meaning+'.':meaning};
}
function descriptionClue(item,feature,options,mode='match',genders=3) {
  const [noun,gender]=descriptionNouns[item];
  const targets=options.map(s=>descriptionText(item,s.split(' '),mode==='dress'));
  const {pl,en,adjectives}=targets[0];
  const kind=mode==='dress'?'Dressing room':'Description Hunt';
  const base={item,feature,noun,gender,pl,en,kind,word:false,mode,adjectives};
  if (mode==='endings') {
    // Listen and Slow play just the noun until the player supplies the ending.
    const forms=descriptionGenders.slice(0,genders).map((name,g)=>({
      label:adjectiveForm(adjectives[0],g),gender:name
    }));
    return {...base,targets:forms,answer:gender,spoken:[noun,pl]};
  }
  return {...base,targets,answer:0,spoken:mode==='match'?targets.map(t=>t.pl):[pl]};
}
function makeDescriptionStages() {
  const lesson=(art,pl,title,clues,group)=>({
    art,pl,title,clues,pack:'descriptions-'+group,picture:false,description:true
  });
  const match=(item,correct,a,b)=>descriptionClue(item,'colour',[correct,a,b]);
  const contrasts=(feature,...rows)=>rows.map(([item,answer])=>{
    const pair=featurePairs[feature];
    return descriptionClue(item,feature,[pair[answer],pair[1-answer]]);
  });
  const endings=(count,...rows)=>rows.map(([item,word])=>
    descriptionClue(item,'colour',[word],'endings',count));
  const dress=(item,feature,...options)=>descriptionClue(item,feature,options,'dress');
  return [
    lesson('kitchen','Kolory','Colours',[
      match('mug','czerwony','niebieski','zielony'),
      match('hat','niebieski','różowy','żółty'),
      match('ball','zielony','fioletowy','czerwony'),
      match('umbrella','żółty','niebieski','różowy'),
      match('bag','brązowy','biały','zielony'),
      match('gift','fioletowy','żółty','niebieski'),
      match('shirt','biały','czarny','czerwony'),
      match('scarf','różowy','niebieski','zielony'),
      match('towel','szary','żółty','fioletowy'),
      match('chair','czarny','biały','czerwony')
    ],1),
    lesson('living-room','Wielkość','Big and small',contrasts('size',
      ['ball',0],['gift',1],['mug',1],['bag',0],['chair',1],['umbrella',0]),2),
    lesson('balcony','Długość','Long and short',contrasts('length',
      ['scarf',0],['train',1],['dress',0],['spoon',1],['pen',1],['towel',0]),2),
    lesson('town','Wysokość','High and low',contrasts('height',
      ['tower',1],['house',0],['shelf',0],['table',1],['tree',0],['chair',1]),3),
    lesson('coffee','Temperatura','Hot and cold',contrasts('heat',
      ['coffee',0],['milk',1],['water',1],['soup',0],['drink',1],['tea',0]),3),
    lesson('bathroom','Wilgoć','Wet and dry',contrasts('wet',
      ['towel',0],['shirt',1],['hat',0],['umbrella',0],['scarf',1],['tee',1]),4),
    lesson('train','Waga','Heavy and light',contrasts('weight',
      ['pack',0],['bag',1],['bucket',1],['gift',0],['suitcase',0],['chair',1]),4),
    lesson('bedroom','Rodzaj','Masculine and feminine',endings(2,
      ['towel','żółty'],['shirt','żółty'],['hat','niebieski'],['mug','niebieski'],
      ['scarf','krótki'],['dress','czerwony'],['ball','biały'],['gift','zielony'],
      ['pack','czarny'],['bag','różowy']),5),
    lesson('living-room','Rodzaj nijaki','Neuter endings',endings(3,
      ['chair','żółty'],['umbrella','zielony'],['bucket','niebieski'],['hat','fioletowy'],
      ['bed','biały'],['tree','wysoki'],['shirt','różowy'],['pack','niebieski'],
      ['milk','gorący'],['towel','czerwony'],['ball','żółty'],['window','brązowy']),5),
    // Each trio builds one outfit. The chosen clothes are recoverable from the
    // solved clues alone, so the fox keeps its clothes across a reload.
    lesson('bedroom','Przymierzalnia','Mixed challenge · Dressing room',[
      dress('shirt','colour','żółty','niebieski','zielony'),
      dress('scarf','colour','niebieski','różowy','biały'),
      dress('hat','colour','czerwony','zielony','żółty'),
      dress('sweater','colour','zielony','fioletowy','brązowy'),
      dress('scarf','length','krótki','długi'),
      dress('hat','wet','suchy','mokry'),
      dress('tee','colour','różowy','szary','czarny'),
      dress('scarf','length','długi','krótki'),
      dress('hat','colour','fioletowy','biały','niebieski'),
      dress('jacket','wet','suchy','mokry'),
      dress('scarf','length','długi żółty','krótki żółty','długi czerwony'),
      dress('hat','wet','suchy zielony','mokry zielony','suchy czerwony')
    ],6)
  ];
}

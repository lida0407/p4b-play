// A paper-cut Warsaw panorama. All scenery is local vector artwork.
// Landmarks stay near the centre on small portrait screens.
function vistula(){
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const stars=repeat(108,i=>{
    const x=(i*349)%1440,y=(i*i*31+77*i)%442;
    return i%7?`<circle cx="${x}" cy="${y}" r="${.75+i%3*.45}"/>`:
      `<path transform="translate(${x} ${y})" d="M0-6L1-1L5 0L1 1L0 6L-1 1L-5 0L-1-1Z"/>`;
  });
  const city=repeat(53,i=>{
    const w=30,h=42+(i*79)%117;
    return `<rect x="${28*i}" y="${550-h}" width="${w}" height="${h}"/>`;
  });
  const roofs=repeat(27,i=>{
    const y=484-(i*13)%31;
    return `<g transform="translate(${54*i} ${y})">
      <path fill="${['#554161','#543559','#744463','#624062'][i%4]}" d="M0 10L27 -15L54 10V120H0Z"/>
      <path fill="#292948" d="M0 10L27 -20L54 10H43L27 -9L10 10ZM8 -3H14V-17H8Z"/>
      <path d="M6 38H48M6 64H48" stroke="#382f4e" stroke-width="14" stroke-dasharray="7 9"/>
      <path class="windowGlow" d="M6 38H48M6 64H48" stroke="#ffd28c" stroke-width="11" stroke-dasharray="${i%2?'7 25':'0 16 7 28'}"/>
      </g>`;
  });
  const cables=repeat(9,i=>`<path d="M${585-i*31} 571L625 ${391+i*13}L${665+i*31} 571"/>`);
  const trail=repeat(82,i=>`<path d="M${(i*211)%1440} ${605+(i*23)%208}h${18+(i*5)%58}" opacity="${.13+i%4*.055}"/>`);
  const sparkle=repeat(22,i=>`<path d="M${682+(i*19)%72} ${602+i*10}h${12+i*2}"/>`);
  return `<svg class="horizon" aria-hidden="true" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="riverDusk" x2="0" y2="1"><stop stop-color="#655885"/><stop offset="1" stop-color="#181e40"/></linearGradient>
      <linearGradient id="riverDay" x2="0" y2="1"><stop stop-color="#eeb1a6"/><stop offset=".62" stop-color="#686d99"/><stop offset="1" stop-color="#373e69"/></linearGradient>
      <radialGradient id="sunshine"><stop stop-color="#fffad5" stop-opacity=".85"/><stop offset="1" stop-color="#ffddc6" stop-opacity="0"/></radialGradient>
      <g id="spire"><path d="M-17 570V414L-23 410L-10 389L-6 361L0 327L6 361L10 389L23 410L17 414V570Z"/>
        <circle cy="323" r="4" fill="#ffcf91"/><path class="windowGlow" stroke="#ffe2a6" d="M-6 422V436M5 422V436" stroke-width="5"/></g>
    </defs>
    <g class="starField" fill="#fff3cd">${stars}</g>
    <g class="moonset"><circle cx="613" cy="285" r="115" fill="url(#sunshine)" opacity=".24"/>
      <path d="M616 250A35 35 0 1 0 648 286A28 28 0 0 1 616 250" fill="#fff2c8"/></g>
    <g class="sunrise"><circle cx="737" cy="383" r="196" fill="url(#sunshine)"/><circle cx="737" cy="383" r="55" fill="#fff6ca"/></g>
    <g class="cloudBanks" fill="#ffc2be" opacity=".36">
      <path d="M-70 318Q80 295 250 306Q363 261 437 302Q514 297 610 320ZM806 278Q870 255 946 256Q1042 232 1103 255Q1371 257 1450 272Z"/>
      <path d="M520 354Q621 336 687 348L832 354ZM56 215Q176 194 252 211L360 215ZM982 382Q1080 372 1226 377L1300 384Z"/>
    </g>
    <g class="flight" fill="none" stroke="#604565" stroke-width="3">${repeat(5,i=>`<path transform="translate(${660+i*35} ${286-i%3*16})" d="M-12 0Q-4 -1 0 6Q4 -1 12 0"/>`)}</g>
    <g fill="#755480" opacity=".63">${city}</g>
    <g fill="#403559">
      <use href="#spire" x="491"/><use href="#spire" x="548" y="12"/>
      <path d="M320 543V376L363 332V543M374 543V404L428 384V543M962 543V345L1036 366V543M1070 543V321L1107 296V543"/>
      <path d="M765 545V440H790V386H801V332H810V305H819L825 236L831 305H840V332H849V386H860V440H888V545Z"/>
      <path d="M825 239V218M804 343H846M798 379H852M789 426H861M768 450H882" stroke="#ffb293" stroke-width="3"/>
      <path class="windowGlow" d="M810 390V422M825 390V422M840 390V422M797 449V483M812 449V483M827 449V483M842 449V483" stroke="#ffd499" stroke-width="5" stroke-dasharray="7 5"/>
      <circle cx="825" cy="360" r="12" fill="#ffd797"/><path d="M825 351V360L833 363" stroke="#453457" stroke-width="2.7" fill="none"/>
    </g>
    ${roofs}
    <rect y="571" width="1440" height="250" fill="url(#riverDusk)"/>
    <rect class="riverMorning" y="571" width="1440" height="250" fill="url(#riverDay)"/>
    <g fill="none" stroke="#ffe7be" stroke-width="3" stroke-linecap="round">${trail}<g class="shimmer">${sparkle}</g></g>
    <path d="M608 618L625 377L643 618" stroke="#34304f" stroke-width="9" fill="none"/>
    <g fill="none" stroke="#ffdfa6" opacity=".79" stroke-width="1.7">${cables}</g>
    <g fill="#232342"><path d="M0 569H1440V588H0ZM247 580H281L270 647H258ZM970 580H1004L993 648H981Z"/>
      <path d="M0 565H1440" stroke="#ffbd82" stroke-width="4" stroke-dasharray="5 23"/></g>
    <g class="firstTram">
      <path d="M35 543L48 531H74L63 543" fill="none" stroke="#383050" stroke-width="2"/>
      <rect x="0" y="541" width="153" height="28" rx="7" fill="#c74a53"/>
      <path d="M0 562H153" stroke="#ffbc5f" stroke-width="5"/>
      <path d="M6 552H151" stroke="#fff1b2" stroke-width="11" stroke-dasharray="13 6"/>
      <circle cx="153" cy="562" r="4" fill="#fffbd7"/>
    </g>
  </svg>`;
}
function finishDay(g,slow){
  if(document.getElementById('daybreak')||!endDay(g))return;
  toTown();
  if(g.stage!=='town'||!prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const screen=document.createElement('button'),duration=slow?3100:1850;
  screen.id='daybreak';screen.type='button';
  screen.style.setProperty('--time',duration+'ms');
  screen.setAttribute('aria-label',[localText('Good morning'),localText(DAY[weekday(g)]),localText('Day '+g.day),localText('Skip animation')].join(' · '));
  screen.innerHTML=`<span class="skyMorning"></span>${vistula()}
    <span class="skyWords lightsOut"><strong lang="pl">Dobranoc</strong><small>Good night</small></span>
    <span class="skyWords wakeUp"><strong lang="pl">Dzień dobry</strong><small>Good morning · ${DAY[weekday(g)]} · Day ${g.day}</small></span>
    <span class="skipDay">Tap to skip ${icon('next')}</span>`;
  localizeView(screen);
  app.inert=true;document.body.append(screen);
  function closeDawn(){
    clearTimeout(timer);
    screen.remove();app.inert=false;
    document.removeEventListener('keydown',skip,true);
  }
  function skip(event){
    event.stopPropagation();
    if(['Escape','Enter',' '].includes(event.key)){event.preventDefault();closeDawn()}
  }
  const timer=setTimeout(closeDawn,duration);
  document.addEventListener('keydown',skip,true);
  screen.addEventListener('click',closeDawn,{once:true});
  screen.focus({preventScroll:true});
}

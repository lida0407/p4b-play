// URL bars, a keyboard and rotation can each change the space for a sheet.
// Leave pinch zoom to the browser. Resizing must never replay a line.
function keepSearchVisible(input){
  if(!input?.matches('input.search')||!sheet.open||!input.isConnected)return;
  requestAnimationFrame(()=>{
    if(!sheet.open||input!==document.activeElement)return;
    const field=input.getBoundingClientRect(),title=sheet.querySelector('.modalTitle').getBoundingClientRect();
    if(field.top<title.bottom+3||field.bottom>sheet.getBoundingClientRect().bottom-60){
      sheet.scrollTop+=field.top-title.bottom-8;
    }
  });
}
let screenFrame=0,mapWidth=innerWidth;
function fitPhone(){
  const view=window.visualViewport;
  if(view&&Math.abs(view.scale-1)>.02)return;
  const root=document.documentElement;
  root.style.setProperty('--visual-height',Math.round(view?.height||innerHeight)+'px');
  root.style.setProperty('--visual-top',Math.round(view?.offsetTop||0)+'px');
  keepSearchVisible(document.activeElement);
  if(mapWidth!==innerWidth&&game?.stage==='town'&&!travelling&&!app.querySelector('.overview')){
    centreMap(game.pos);
  }
  mapWidth=innerWidth;
}
function requestPhoneFit(){
  cancelAnimationFrame(screenFrame);screenFrame=requestAnimationFrame(fitPhone);
}
window.addEventListener('resize',requestPhoneFit,{passive:true});
window.visualViewport?.addEventListener('resize',requestPhoneFit,{passive:true});
window.visualViewport?.addEventListener('scroll',requestPhoneFit,{passive:true});
sheet.addEventListener('focusin',e=>keepSearchVisible(e.target));
sheet.addEventListener('keydown',e=>{
  if(e.target.matches('input.search')&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur()}
});
fitPhone();

// The overview is a locator. Touching it zooms to a neighbourhood first,
// so a small target on a phone can never spend a day by mistake.
function changeMapScale(all,focus=null){
  const frame=app.querySelector('.mapFrame'),view=frame.querySelector('.mapWindow');
  const button=frame.querySelector('.mapScale'),canvas=view.querySelector('.cityMap');
  frame.classList.toggle('overview',all);
  button.querySelector('span').textContent=localText(all?'Explore':'Overview');
  button.setAttribute('aria-label',localText(all?'Explore streets':'Show entire city'));
  button.setAttribute('aria-pressed',String(all));
  for(const node of frame.querySelectorAll('.landmark')){
    node.dataset.do=all?'map-focus':'walk';
    node.title=localText((all?'Zoom to ':'Visit ')+PLACES[VENUES[node.dataset.n]][0]+' · '+districtFor(node.dataset.n));
  }
  if(!all){
    const [x,y]=focus||heroPosition(game.pos);
    view.scrollTo({left:canvas.offsetWidth*x/100-view.clientWidth/2,top:canvas.offsetHeight*y/100-view.clientHeight/2,behavior:'instant'});
  }
}
app.addEventListener('click',e=>{
  const city=e.target.closest('.overview .cityMap');
  if(!city||e.target.closest('button'))return;
  const r=city.getBoundingClientRect();
  changeMapScale(false,[(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]);
});

// Practice is a separate conversation. It never answers a real invitation.
Object.assign(storyPack,(()=>{
  function face(id,n){
    if(CITIZENS[id].arrival){
      const mood=['shock','panic','blush','laughter'][n];
      return `<span class="comicFace single" role="img" aria-label="${CITIZENS[id].name} · ${COMICS.reactions[n][0]}"><img data-art="${id}-${mood}" alt=""></span>`;
    }
    return `<span class="comicFace pose${n}" role="img" aria-label="${CAST[id].name} · ${COMICS.reactions[n][0]}"><img data-art="sticker-${id}" alt=""></span>`;
  }
  function stickers(g){
    return button('stickers',face(g.me,0)+'<span><b>Sticker chat</b><small>Try a Polish reaction</small></span>','next','comicEntry');
  }
  // Only a particular punchline triggers a sticker. Ordinary replies,
  // sensitive stories and invitations keep their original presentation.
  const shock=0,panic=1,blush=2,laugh=3;
  const punchlines={
    alex:{camera:[null,laugh],album:[null,blush]},
    ola:{coast:[blush,panic],rush:[null,shock]},
    bruno:{bake:[laugh,null],midnight:[null,blush]},
    kasia:{tempo:[null,panic],song:[laugh,laugh]},
    leon:{last:[null,blush],rhyme:[null,laugh]},
    maja:{plant:[laugh,null],berry:[null,blush]}
  };
  function comicLine(id,n,line){
    return `<div class="comicCards">${face(id,n)}${homeLine(id,line)}</div>`;
  }
  function chatJoke(v){
    if(CITIZENS[v.id].arrival&&v.chat.choice!==null){
      if(v.chat.key!=='arrival'){
        if(!NEIGHBOURS[v.id])return '';
        const topic=CHATS[v.id].findIndex(c=>c.key===v.chat.key);
        const mood=topic===1?[blush,laugh]:[shock,panic];
        return comicLine(v.id,mood[v.chat.choice],chatSpeech(v));
      }
      const moods={roza:[2,3],nika:[3,1],daria:[3,0],jagna:[3,2],witek:[2,3],pola:[2,3],anka:[2,1],felek:[0,3],nina:[0,1],lila:[2,3],radek:[3,0],maks:[3,1],tola:[0,2],mila:[2,3],klara:[0,3],olek:[3,1]};
      return comicLine(v.id,(moods[v.id]||[blush,laugh])[v.chat.choice],chatSpeech(v));
    }
    const n=punchlines[v.id]?.[v.chat.key]?.[v.chat.choice];
    return n==null?'':comicLine(v.id,n,chatSpeech(v));
  }
  // Existing card-table jokes have a matching expression. Keep every other
  // activity and every neighbour on their usual spoken line.
  function cardJoke(id,a){
    if(a.key!=='cards'||!IDS.includes(id))return '';
    const n={alex:shock,ola:laugh,bruno:shock,kasia:laugh,leon:laugh,maja:blush}[id]??laugh;
    return comicLine(id,n,a.reply);
  }
  function chat(id,j,choice=-1,sent=false){
    const me=game.me, options=IDS.filter(who=>who!==me);
    const [mood,line]=COMICS.jokes[id][j];
    const reply=COMICS.reactions[choice]?.[1];
    const data=`data-id="${id}" data-joke="${j}"`;
    const bubble=(who,n,text)=>`<div class="comicBubble">${face(who,n)}<div>
      <b>${CAST[who].name}</b>
      <div lang="pl">${sentence(who,text)}</div>
      ${prefs.translations?'<small>'+en(text)+'</small>':''}
      ${homeSound(who,text)}</div></div>`;
    const pick=`<div class="comicPicker"><b>Pick a sticker</b>
      <div>${COMICS.reactions.map(([name,text],n)=>button('sticker-pick',
        face(me,n)+'<span lang="pl">'+pl(text)+'</span>',null,'comicTile',
        data+' data-n="'+n+'" aria-pressed="'+(n===choice)+'"')).join('')}</div></div>`;
    modal('Sticker chat',`<section class="comicRoom">
      <div class="comicCast" role="group" aria-label="Practice with">
        ${options.map(who=>button('sticker-with',avatar(who)+'<span>'+CAST[who].name+'</span>',null,
          'comicContact','data-id="'+who+'" aria-pressed="'+(id===who)+'"')).join('')}
      </div>
      ${bubble(id,mood,line)}
      ${!sent?pick:''}
      ${reply?'<div class="comicAnswer">'+bubble(me,choice,reply)+'</div>':''}
      ${sent?`<div class="comicButtons">${button('sticker-again','Try another reply','back','soft slim',data)}
        ${button('sticker-next','Next joke','next','primary slim',data)}</div>`:
        reply?button('sticker-send','Send sticker','arrow','primary',data+' data-n="'+choice+'"'):
        button('sticker-next','Next joke','next','soft slim',data)}
      <small>Practice only · No time or hearts spent</small>
      ${button('phone','Back to messages','back','quiet slim')}
    </section>`);
    if(reply&&!sent){
      sheet.querySelector('[data-do="sticker-send"]').scrollIntoView({block:'nearest'});
      sheet.querySelector('[aria-pressed=true].comicTile').focus({preventScroll:true});
    }
    if(!sent)say(reply?me:id,reply||line,false,true);
  }
  function stickerAction(el){
    const {do:act,id,joke,n}=el.dataset;
    if(!game)return false;
    const others=IDS.filter(who=>who!==game.me);
    if(act==='stickers'){
      const sender=messageToday(game)?.id;
      const who=others.includes(sender)?sender:others[(game.day-1)%others.length];
      chat(who,(game.day-1)%COMICS.jokes[who].length);
      return true;
    }
    if(!act?.startsWith('sticker-')||!others.includes(id))return false;
    const jokes=COMICS.jokes[id],j=Number(joke);
    if(act==='sticker-with')chat(id,(game.day-1)%jokes.length);
    else if(!jokes[j])return true;
    else if(act==='sticker-next')chat(id,(j+1)%jokes.length);
    else if(act==='sticker-again')chat(id,j);
    else if(act==='sticker-pick'&&COMICS.reactions[+n])chat(id,j,+n);
    else if(act==='sticker-send'&&COMICS.reactions[+n]){
      learn(game,id,jokes[j][1]);learn(game,game.me,COMICS.reactions[+n][1]);
      storeGame();chat(id,j,+n,true);chime();notice('Sticker sent');
    }
    return true;
  }
  return {stickers,cardJoke,chatJoke,stickerAction};
})());

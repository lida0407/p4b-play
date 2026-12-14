// Each exchange follows the actual speaker. No table in this file selects a partner.
const ROMANCE_SCENES={
  "alex-ola/spring":[
    "Zrobisz mi zdjęcie?|Will you take my picture?",
    "Tak. Pocałujesz mnie w policzek?|Yes. Will you kiss me on the cheek?",
    "To ustaw samowyzwalacz. Ja cię pocałuję!|Set the timer, then. I’ll give you a kiss!",
    "Już robię.|Taking it now.",
    "A teraz twoja kolej. Masz płatek na policzku.|Your turn now. You’ve got a petal on your cheek."],
  "alex-ola/summer":[
    "Odłożysz na chwilę aparat?|Will you put the camera down for a minute?",
    "Pocałuj mnie.|Kiss me.",
    "Chyba pierwszy raz cieszę się, że nie mamy zdjęcia.|I think this is the first time I’m glad we don’t have a photo.",
    "Przytul mnie.|Hug me.",
    "Leje, a ja wcale nie chcę się stąd ruszać.|It’s pouring, and I don’t want to move an inch."],
  "alex-ola/autumn":[
    "Pod parasolem jest miejsce dla dwojga. Którędy idziemy?|There’s room for two under this umbrella. Which way shall we go?",
    "Dłuższą drogą.|The long way.",
    "Świetnie. Po drodze pokażę ci mój pierwszy szkic Warszawy.|Good. I’ll show you my first sketch of Warsaw on the way.",
    "Chodźmy do kawiarni.|Let’s go to the café.",
    "Mam tam coś dla ciebie. Narysowałam nas pod tym parasolem.|I have something for you there. I drew us under this umbrella."],
  "alex-ola/winter":[
    "Została jedna klatka. Co chcesz zapamiętać?|One frame left. What do you want to remember?",
    "Nas dwoje.|The two of us.",
    "Powieszę to zdjęcie obok mojego szkicu. W kuchni.|I’ll hang the photo next to my sketch. In the kitchen.",
    "Ten uśmiech.|That smile.",
    "To zostań. Chcę się tak uśmiechać przy tobie co rano.|Then stay. I want to smile like this with you every morning."],
  "leon-maja/spring":[
    "Mogę ci wpiąć stokrotkę za ucho?|May I tuck a daisy behind your ear?",
    "Tylko jeśli zostaniesz.|Only if you stay.",
    "Do wieczora. Potem odprowadzisz mnie na tramwaj.|Until evening. Then you can walk me to the tram.",
    "Tak, będziemy do pary.|Yes, we’ll match.",
    "No to mamy pierwsze wspólne zdjęcie do zrobienia.|Then we have our first photo together to take."],
  "leon-maja/summer":[
    "Przeczytałam twój wiersz. Jak ma się skończyć?|I read your poem. How should it end?",
    "Pocałuj mnie.|Kiss me.",
    "Tego wersu już nie zmieniaj.|Don’t change that line.",
    "Przytul mnie.|Hug me.",
    "Nie spieszmy się. Następny tramwaj jest za kwadrans.|Let’s take our time. The next tram is in fifteen minutes."],
  "leon-maja/autumn":[
    "Obudzisz mnie na naszym przystanku?|Will you wake me at our stop?",
    "Oprzyj się o mnie.|Lean on me.",
    "Tak mi dobrze. Zamknę oczy tylko na chwilę.|I’m so comfortable. I’ll close my eyes for just a moment.",
    "Poczytam ci po drodze.|I’ll read to you on the way.",
    "Ten o stokrotce. Znam go już na pamięć.|The one about the daisy. I know it by heart now."],
  "leon-maja/winter":[
    "Pierwsze przebiśniegi. Gdzie je posadzimy?|The first snowdrops. Where shall we plant them?",
    "Pod oknem.|Under the window.",
    "Będę je widzieć co rano.|I’ll see them every morning.",
    "W ogrodzie na podwórku.|In the courtyard garden.",
    "A obok postawimy ławkę. Na niej napiszesz kolejny wiersz.|And we’ll put a bench beside them. You can write your next poem there."],
  "bruno-kasia/spring":[
    "Masz mąkę na nosie. Mogę?|You’ve got flour on your nose. May I?",
    "Tylko delikatnie.|Just be gentle.",
    "Gotowe. A teraz naucz mnie piec chleb.|There. Now teach me to bake bread.",
    "A co mi za to zagrasz?|And what will you play for me?",
    "Osiem taktów. Tyle na razie mam.|Eight bars. That’s all I have so far."],
  "bruno-kasia/summer":[
    "Muzyka ucichła. Co teraz?|The music’s stopped. What now?",
    "Pocałuj mnie.|Kiss me.",
    "Właśnie wymyśliłam zakończenie walca.|I just thought of an ending for the waltz.",
    "Przytul mnie.|Hug me.",
    "Słyszę twoje serce. Idealne tempo.|I can hear your heartbeat. Perfect tempo."],
  "bruno-kasia/autumn":[
    "Ręce wciąż mi drżą. Jak mi poszło?|My hands are still shaking. How did I do?",
    "Zagrasz na bis?|Will you play an encore?",
    "Tak. Tym razem patrzę tylko na ciebie.|Yes. This time I’ll look only at you.",
    "Mogę cię pocałować w rękę?|May I kiss your hand?",
    "Tak. Już lepiej. Chyba pierwszy raz nie boję się wrócić na scenę.|Yes. That’s better. For once I’m not afraid to go back onstage."],
  "bruno-kasia/winter":[
    "Zamknąłeś piekarnię. Zagram ci coś?|The bakery’s closed. Shall I play something for you?",
    "Zatańczmy bez muzyki.|Let’s dance without music.",
    "Raz, dwa, trzy… Z tobą nawet nie muszę liczyć.|One, two, three… With you I don’t even need to count.",
    "Zanuć naszego walca.|Hum our waltz.",
    "A ty prowadź. Od dziś to nasz taniec na koniec dnia.|You lead. From now on, this is how we’ll end each day."],
};
const ROMANCE_KINDS=['spring','summer','autumn','winter','home'];
const KISS_ME='Pocałuj mnie.|Kiss me.',HUG_ME='Przytul mnie.|Hug me.';
const QUIET_MOMENT=['Zostańmy tu jeszcze chwilę.|Let’s stay here a little longer.','Dobrze. Mamy czas.|Sure. We have time.'];
const SHARED_MOMENTS={
  spring:['Masz już plany na jutro?|Do you have plans for tomorrow?',
    'Pokażę ci mój ulubiony park.|I’ll show you my favourite park.','To ja przyniosę kawę.|Then I’ll bring coffee.',
    'Może śniadanie nad Wisłą?|How about breakfast by the Vistula?','Znam idealne miejsce.|I know the perfect spot.'],
  summer:['Czego teraz chcesz?|What would you like now?',KISS_ME,'Na tę chwilę czekam od rana.|I’ve been waiting for this moment all morning.',
    HUG_ME,'Tak mi dobrze przy tobie.|I feel so good next to you.'],
  autumn:['Zimno ci?|Are you cold?',
    'Daj mi rękę.|Give me your hand.','Teraz już mi ciepło.|Now I’m warm.',
    'Chodźmy na gorącą czekoladę.|Let’s go for hot chocolate.','Znam małą kawiarnię za rogiem.|I know a little café around the corner.'],
  winter:['Co chcesz zapamiętać z tego roku?|What do you want to remember from this year?',
    'Nasz pierwszy spacer.|Our first walk.','Pamiętam każdy krok.|I remember every step.',
    'Ten uśmiech.|That smile.','A ja twój.|And I want to remember yours.'],
  home:['Zostało nam pięć minut. Co robimy?|We have five minutes left. What shall we do?',
    HUG_ME,'Pod tym kocem jest miejsce dla dwojga.|There’s room for two under this blanket.',
    'Poczytam ci.|I’ll read to you.','Tylko nie zdradzaj zakończenia.|Just don’t give away the ending.']
};
// Small details from the pair's existing outing. Each line can be spoken by either person.
const SUMMER_LINES={
 'alex-bruno':['Two little bread animals stand nose to nose in the last photo.','A teraz my?|Our turn now?'],
 'alex-kasia':['A light tied to the violin bow has drawn a heart across the photograph.','Jeszcze jedno zdjęcie czy przerwa?|One more photo or a break?'],
 'alex-leon':['A tram from an old negative rolls past, its number finally clear.','Przepuścimy ten tramwaj?|Shall we let this tram go by?'],
 'alex-maja':['In the courtyard window a red tulip frames your reflection.','A po zdjęciu?|And after the photo?'],
 'bruno-leon':['On the last paper bag, a poem about bread stops one line short.','Jak się kończy ten wiersz?|How does this poem end?'],
 'bruno-maja':['You split the last doughnut. A drop of rose jam lands on the tablecloth.','Masz ochotę na coś słodkiego?|Are you in the mood for something sweet?'],
 'bruno-ola':['The first train pulls out. One breakfast box is left, with two napkins.','Mamy chwilę dla siebie. Co teraz?|We have a moment to ourselves. What now?'],
 'kasia-leon':['The night tram rounds the bend just as the ticket poem falls into three-quarter time.','Czego brakuje w tej piosence?|What’s missing from this song?'],
 'kasia-maja':['The garden path runs out a few bars before the tune does.','Jak skończymy ten spacer?|How shall we end this walk?'],
 'kasia-ola':['The café bell rings in tune for once. The last of the audience has gone.','Co zrobimy na bis?|What shall we do for an encore?'],
 'leon-ola':['A note on the thermos asks the last tram driver for a two-line reply.','A zanim odjedziemy?|And before we leave?'],
 'maja-ola':['Two candied violets are all that remain of the edible bouquet.','Na co masz ochotę?|What do you feel like?']
};
const HOME_LINES={
 'alex-ola':['Słyszysz deszcz?|Can you hear the rain?',KISS_ME,'Niech pada do rana.|Let it rain until morning.',
   'Zróbmy herbatę.|Let’s make tea.','Ja przyniosę kubki.|I’ll bring the mugs.'],
 'leon-maja':['Jeszcze jedna strona?|One more page?',
   'Poczytamy razem?|Shall we read together?','Tak. Tym razem powoli.|Yes. Slowly this time.',
   'Zróbmy sobie przerwę.|Let’s take a break.','Zaznaczę stronę stokrotką.|I’ll mark the page with a daisy.'],
 'bruno-kasia':['Jeszcze pięć minut?|Five more minutes?',HUG_ME,'Budzik może poczekać.|The alarm can wait.',
   'Zanuć naszego walca.|Hum our waltz.','Tylko cicho. Sąsiedzi śpią.|Very quietly. The neighbours are asleep.']
};
// The player may also be the person who spoke first in the original scenes.
const OTHER_VIEW={
 'alex-ola/spring':['Zrobimy sobie zdjęcie?|Shall we take a photo together?',
   'Dam ci buziaka w policzek.|I’ll kiss you on the cheek.','Już ustawiam samowyzwalacz.|I’m setting the timer now.',
   'Stań pod tym drzewem.|Stand under that tree.','Tu? Pod kwiatami?|Here? Under the blossoms?'],
 'alex-ola/summer':['Odkładam aparat. Co teraz?|I’m putting the camera down. What now?',KISS_ME,'To zdjęcie zostanie w mojej pamięci.|I’ll keep this picture in my memory.',HUG_ME,'Niech pada do rana.|Let it rain until morning.'],
 'alex-ola/autumn':['Którędy idziemy?|Which way shall we go?','Dłuższą drogą.|The long way.','Mamy czas na jeszcze jedno zdjęcie.|We have time for one more photo.','Chodźmy do kawiarni.|Let’s go to the café.','Pokażesz mi swój szkic?|Will you show me your sketch?'],
 'alex-ola/winter':['Została jedna klatka. Co chcesz zapamiętać?|One frame left. What do you want to remember?','Nas dwoje.|The two of us.','To ustawiam samowyzwalacz.|Then I’ll set the timer.','Ten uśmiech.|That smile.','A ja twój.|And I want to remember yours.'],
 'leon-maja/spring':['Dla kogo ta stokrotka?|Who’s that daisy for?','Dla ciebie. Mogę?|For you. May I?','Tak, za ucho.|Yes, behind my ear.','Włożę ją do książki.|I’ll put it in a book.','Obok mojego wiersza?|Next to my poem?'],
 'leon-maja/summer':['Jak mam skończyć ten wiersz?|How should I finish this poem?',KISS_ME,'To będzie mój ulubiony wers.|That will be my favourite line.',HUG_ME,'Następny tramwaj jest za kwadrans.|The next tram is in fifteen minutes.'],
 'leon-maja/autumn':['Chcesz odpocząć?|Would you like to rest?','Mogę się o ciebie oprzeć?|Can I lean on you?','Tak. Obudzę cię na naszym przystanku.|Yes. I’ll wake you at our stop.','Przeczytaj mi wiersz.|Read me a poem.','Ten o stokrotce?|The one about the daisy?'],
 'leon-maja/winter':['Gdzie posadzimy przebiśniegi?|Where shall we plant the snowdrops?','Pod oknem.|Under the window.','Będę je widzieć co rano.|I’ll see them every morning.','W ogrodzie na podwórku.|In the courtyard garden.','A obok postawimy ławkę.|And we’ll put a bench next to them.'],
 'bruno-kasia/spring':['Gdzie mam mąkę?|Where have I got flour?','Na nosie. Mogę?|On your nose. May I?','Tak, tylko delikatnie.|Yes, just be gentle.','Spójrz w lustro.|Look in the mirror.','A to niespodzianka!|What a surprise!'],
 'bruno-kasia/summer':['Jeszcze jeden taniec?|One more dance?',KISS_ME,'Tak powinien się kończyć każdy walc.|Every waltz should end like this.',HUG_ME,'Słyszę twoje serce. Idealne tempo.|I can hear your heartbeat. Perfect tempo.'],
 'bruno-kasia/autumn':['Co za koncert! Jak się czujesz?|What a concert! How are you feeling?','Pocałuj mnie w rękę.|Kiss my hand.','Z przyjemnością.|With pleasure.','Chyba zagram na bis.|I think I’ll play an encore.','Będę w pierwszym rzędzie.|I’ll be in the front row.'],
 'bruno-kasia/winter':['Piekarnia zamknięta. Zatańczymy?|The bakery is closed. Shall we dance?','Zatańczmy bez muzyki.|Let’s dance without music.','Raz, dwa, trzy…|One, two, three…','Zanuć naszego walca.|Hum our waltz.','A ty prowadź.|You lead.']
};
function romanceScript(me,id,kind){
  const pair=pairKey(me,id),key=pair+'/'+kind;
  const lines=kind==='home'?HOME_LINES[pair]:ROMANCE_SCENES[key]&&(id===pair.split('-')[1]?ROMANCE_SCENES:OTHER_VIEW)[key];
  const [question,a,b,c,d]=lines||SHARED_MOMENTS[kind];
  return {question:kind==='summer'&&SUMMER_LINES[pair]?SUMMER_LINES[pair][1]:question,choices:[[a,b],[c,d],QUIET_MOMENT]};
}
function romanceLines(speak){
  for(const me of IDS)for(const id of IDS)if(me!==id)for(const kind of ROMANCE_KINDS){
    const {question,choices}=romanceScript(me,id,kind);
    speak(id,question);
    for(const [a,b] of choices){speak(me,a);speak(id,b)}
  }
}

// A memory is optional on an already completed date. It never advances the calendar,
// spends an activity, makes a promise or changes who the player is dating.
function savedMoment(book,id,kind){
  const row=book?.romance?.[id+'-'+kind];
  if(!Array.isArray(row)||!IDS.includes(id)||id===book.me||!ROMANCE_KINDS.includes(kind))return null;
  const [day,choice]=row;
  if(!Number.isInteger(day)||day<1||day>YEAR_END||![0,1,2].includes(choice))return null;
  if(kind!=='home'&&season({day})[0]!==kind)return null;
  return {me:book.me,id,kind,day,choice};
}
function dateMoment(g){
  if(!g)return null;
  const e=g.evening,s=g.scene,a=g.festival;
  let id,kind=season(g)[0];
  if(g.stage==='festival'&&a?.step==='done'&&a.kind==='date')id=a.id;
  else if(g.stage==='local'&&s?.step===1)id=s.id;
  else if(g.stage==='result'&&s&&daytimeDate(g))id=s.id;
  else if(g.stage==='evening'&&e?.step==='done'&&e.date){
    id=e.guest;
    if(!e.plan){
      if(!(e.recipe===3||e.meal||e.activity)||e.dated)return null;
      kind='home';
    }
  }else return null;
  const f=g.friends[id];
  if(!IDS.includes(id)||id===g.me||!f?.dating||!openHeart(g,id)||savedMoment(g,id,kind))return null;
  if(kind==='summer'&&f.dates<2)return null;
  if(kind==='autumn'&&!(f.steady&&g.partner===id))return null;
  if((kind==='winter'||kind==='home')&&!(f.love&&g.partner===id))return null;
  return {me:g.me,id,kind,day:g.day,token:[g.me,g.seed,g.day,g.stage,id,kind].join('/')};
}
function keepMoment(g,token,choice){
  const m=dateMoment(g);
  if(!m||m.token!==token||![0,1,2].includes(choice))return null;
  const {me,id,kind,day}=m,{question,choices}=romanceScript(me,id,kind);
  g.romance={...g.romance,[id+'-'+kind]:[day,choice]};
  learn(g,id,question);learn(g,me,choices[choice][0]);learn(g,id,choices[choice][1]);
  return savedMoment(g,id,kind);
}
function collectedMoments(book){
  return IDS.flatMap(id=>ROMANCE_KINDS.map(kind=>savedMoment(book,id,kind))).filter(Boolean).sort((a,b)=>a.day-b.day);
}

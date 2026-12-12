// These labels apply to the meanings used by Map Hunt (e.g. złoty is currency).
// Keep the lists explicit. Guessing gender from spelling would mislabel words
// such as tata, wiadomość and noc.
const entryClass = new Map();
for(const [kind,list] of Object.entries({
  verb:'biegać chcieć czekać czesać czytać dawać dostawać dzwonić gotować grać iść jechać jeść karmić kopać kroić kupować mieszać mieszkać mieć myć móc mówić nurkować odjeżdżać odpoczywać oglądać pachnieć pamiętać piec pisać pić podawać podlewać podróżować pomóc potrzebować powtarzać pracować prasować prać przynosić płacić pływać rozmawiać rozumieć sadzić schodzić siedzieć skakać skręcać smarować spacerować spać suszyć szukać słuchać słyszeć ważyć wchodzić widzieć wieszać wracać wsiadać wstawać wybierać wypożyczać wysiadać zamawiać zapraszać zbierać śnić świętować',
  adjective:'biały brązowy ciepły ciężki czarny czerwony duży długi fioletowy gorzki gorący krótki kwaśny lekki mały mokry niebieski niski ostry różowy suchy szary szeroki słodki słony wysoki zielony zimny żółty',
  plural:'bagietki buty bułki drabinki drożdże drzwi góry huśtawki jabłka kaczki kapcie kijki kwiaty lody marchewki ogórki pieniądze pierogi pomidory pączki rodzice rogaliki rękawiczki schody skarpetki spodnie tory usta włosy ziemniaki zęby łabędzie święta życzenia',
  numeral:'cztery dwa dziesięć dziewięć jeden osiem pięć siedem sześć trzy',
  place:'blisko daleko lewo prawo prosto',
  preposition:'między naprzeciwko obok przed za',
  time:'dzisiaj jutro nigdy później późno rano teraz wcześnie wczoraj zaraz zawsze',
  question:'co gdzie kiedy kto',
  expression:'cześć dziękuję proszę przepraszam witam',
  feminine:'aktorka altanka babcia balustrada beczka bombka brzoskwinia burza butelka cebula cena chmura choinka cytryna czapka czekolada córka donica doniczka drabina drukarka dynia fala fasola filiżanka fontanna furtka godzina gotówka gruszka grządka gwiazda głowa herbata jabłoń jesień kanapa kanapka kapusta karta kawa kawiarnia kelnerka klawiatura kokarda kolacja konewka koszula koszulka kołdra książka kuchnia kurtka kurtyna lada lampa lampka latarka latarnia litera lodówka malina mama mapa mgła minuta miska moneta muszla myszka mąka niedziela noc odpowiedź papryka pasta patelnia piaskownica pieczątka pietruszka piłka piżama plaża poduszka podłoga pogoda pomarańcza poręcz pralka przekąska przyjaciółka półka północ ramka reszta rodzina roślina ryba rzeka ręka sałata sałatka sekunda serwetka siostra sobota stopa strona sukienka sypialnia szafa szafka szarlotka szczotka szklanka sól sąsiadka słomka tablica taczka toaleta torba trawa truskawka tęcza ulica umywalka waga walizka wanna wiadomość wieś wieża wiosna wiśnia woda wycieraczka zabawa zabawka zasłona ziemia zima zjeżdżalnia zupa ławka łopata łopatka łyżeczka łyżka łódka ściana ścieżka śliwka środa żaglówka',
  neuter:'biurko ciastko ciasto drzewo dziecko jajko koło krzesło lato lustro masło miasto miejsce mięso mleko molo morze mydło nasiono niebo okno oko południe pranie pytanie siedzenie spotkanie słowo słońce ucho warzywo wiaderko winogrono zdanie łóżko śniadanie',
  masculine:'aktor autor banan banknot bilet blok bochenek brat budzik burak chleb cień cukier czajnik czosnek czwartek dach deser deszcz dom drogowskaz dworzec dywan dzbanek dziadek dzień długopis dżem ekran ekspres film fotel garnek globus gość groszek jogurt kalendarz kaloryfer kasownik kelner koc kolega komin komputer koper kosz koszyk krasnal kubek kwadrans lampion las liść materac miesiąc miód monitor most napój nos nóż obiad obraz obrus ogród owoc palec paragon parasol parawan pałac peron piasek piekarnik pieprz piernik piątek plecak pociąg poniedziałek popcorn portfel prezent projektor prysznic przyjaciel przystanek płaszcz rachunek regał rok rower rozkład rynek ręcznik salon ser sernik sklep staw stolik stragan stół sweter syn szalik szampon szczyt szlak sąsiad słonecznik talerz tata telefon telewizor terminal tramwaj tydzień tytuł uchwyt wazon wiatr widelec wieczór wieniec wtorek wózek zamek zegar zlew złoty śnieg',
})){
  for(const w of list.split(' '))entryClass.set(w,kind);
}

const firstPerson={
  ...Object.fromEntries(Object.values(actionVerbs).map(([v,f])=>[v,f.toLowerCase()])),
  chcieć:'chcę',czekać:'czekam',dzwonić:'dzwonię',grać:'gram',iść:'idę',
  karmić:'karmię',kopać:'kopię',mieć:'mam',mieszkać:'mieszkam',móc:'mogę',
  mówić:'mówię',odjeżdżać:'odjeżdżam',oglądać:'oglądam',pachnieć:'pachnę',
  pamiętać:'pamiętam',płacić:'płacę',podróżować:'podróżuję',pomóc:'pomogę',
  potrzebować:'potrzebuję',powtarzać:'powtarzam',pracować:'pracuję',przynosić:'przynoszę',
  rozmawiać:'rozmawiam',rozumieć:'rozumiem',schodzić:'schodzę',siedzieć:'siedzę',
  skręcać:'skręcam',słyszeć:'słyszę',smarować:'smaruję',śnić:'śnię',
  świętować:'świętuję',wchodzić:'wchodzę',widzieć:'widzę',wracać:'wracam',
  wstawać:'wstaję',wybierać:'wybieram',wypożyczać:'wypożyczam',zamawiać:'zamawiam',
  zapraszać:'zapraszam'
};
const singularForms={
  jabłka:'jabłko',święta:'święto',życzenia:'życzenie',kapcie:'kapeć',łabędzie:'łabędź',
  pieniądze:'pieniądz',rodzice:'rodzic',bagietki:'bagietka',bułki:'bułka',buty:'but',
  góry:'góra',huśtawki:'huśtawka',kaczki:'kaczka',kijki:'kijek',kwiaty:'kwiat',
  marchewki:'marchewka',ogórki:'ogórek',pączki:'pączek',pierogi:'pieróg',
  pomidory:'pomidor',rękawiczki:'rękawiczka',rogaliki:'rogalik',skarpetki:'skarpetka',
  tory:'tor',włosy:'włos',zęby:'ząb',ziemniaki:'ziemniak'
};
const usageNotes={
  usta:'Polish uses a plural form even for one mouth.',
  drożdże:'The Polish word for yeast is plural.',
  spodnie:'Polish uses a plural form for one pair of trousers.',
  drabinki:'The play equipment takes a plural form.',
  drzwi:'Even one door takes a plural form.',
  lody:'For ice cream in general, Polish uses the plural.',
  schody:'A staircase takes the plural form.',
  koło:'Here koło means a wheel.', kolega:'This noun is masculine even though it ends in -a.',
  tata:'This noun is masculine even though it ends in -a.',
  złoty:'Here złoty is a unit of Polish currency.',
  za:'For a location, za means behind and takes the instrumental.',
  przed:'For a location, przed means in front of and takes the instrumental.',
  między:'Use między … a … for between two things.',
  obok:'The noun after obok takes the genitive.',
  naprzeciwko:'The noun after naprzeciwko takes the genitive.',
  lewo:'W lewo means to the left.',prawo:'W prawo means to the right.',
  dziękuję:'Use this to thank someone.',cześć:'An informal greeting or goodbye.',
  proszę:'Use this to say please or when handing someone something.',
  przepraszam:'Use this to apologise or to get someone’s attention.',
  witam:'Use this when welcoming someone.',
  nigdy:'Polish uses a negative verb with nigdy, as in nigdy nie śpię (I never sleep).'
};
function wordNote(w) {
  const kind=entryClass.get(w);
  if(kind==='verb')return w==='pomóc'?'Perfective verb · <b lang="pl">pomogę</b> means I will help.':
    'Verb · first person '+polishTag('ja '+firstPerson[w]);
  if(kind==='adjective'){
    return 'Adjective · masculine, feminine, neuter<br>'+
      [0,1,2].map(g=>polishTag(adjectiveForm(w,g))).join(' · ');
  }
  if(kind==='plural'){
    const form=singularForms[w];
    return 'Plural noun · '+(form?'singular '+polishTag(form):usageNotes[w]);
  }
  const note=usageNotes[w];
  if(descriptionGenders.includes(kind))return 'Noun · '+kind+(note?' · '+note:'');
  return note || {numeral:'Number',place:'Location or direction',time:'Time expression',
    question:'Question word',expression:'Everyday expression',preposition:'Preposition'}[kind];
}

// A case has an outside description and a second clue about the contents.
// Other witnesses supply plausible alternatives. Only the intersection is unique.
const caseFiles=[
 ['train','Zgubiona torba','The missing bag','bag',[
  ['niebieska','blue','blue','book2','Moja torba jest niebieska.','My bag is blue.','W środku są dwie książki.','There are two books inside.','Niebieska torba becomes niebieskiej torby in Szukam niebieskiej torby (I’m looking for a blue bag). Use dwie with the feminine książka.'],
  ['czerwona','red','red','milk','Szukam czerwonej torby.','I’m looking for a red bag.','Jest w niej butelka mleka.','There’s a bottle of milk in it.','Szukać takes the genitive. W niej means in it and refers to torba, a feminine noun.'],
  ['zielona','green','green','apple3','Moja torba jest zielona.','My bag is green.','Mam tam trzy jabłka.','I have three apples in there.','Zielona agrees with torba. Tam tells us where the apples are.']
 ]],
 ['bakery','W piekarni','Bakery parcels','box',[
  ['żółte','yellow','yellow','roll2','To żółte pudełko.','It’s a yellow box.','Są w nim dwie bułki.','There are two rolls in it.','Pudełko is neuter, so żółty becomes żółte. W nim refers to the box.'],
  ['różowe','pink','pink','cake','Pudełko jest różowe.','The box is pink.','W środku jest kawałek ciasta.','There’s a slice of cake inside.','Kawałek means a piece. Ciasto becomes ciasta to tell us what the piece is made of.'],
  ['białe','white','white','cookie3','Poproszę białe pudełko.','The white box, please.','Mam tam trzy ciastka.','I have three biscuits.','Białe goes with pudełko. One biscuit is ciastko. Three are trzy ciastka.']
 ]],
 ['market','Na targu','The fruit mix-up','basket',[
  ['mały','small','small','pear2','Mój koszyk jest mały.','My basket is small.','Są tam dwie gruszki.','There are two pears in there.','Mój and mały are masculine because koszyk is masculine. Dwie is used with gruszki.'],
  ['duży','large','large','pear3','Mam duży koszyk.','I have a large basket.','W środku są trzy gruszki.','There are three pears inside.','Koszyk keeps its form after mam. Listen for trzy, one more than dwie.'],
  ['średni','medium','medium','apple2','Szukam średniego koszyka.','I’m looking for the medium basket.','W koszyku są dwa jabłka.','There are two apples in the basket.','Średni koszyk becomes średniego koszyka after szukam. Use dwa with the neuter jabłko.']
 ]],
 ['library','Po szkole','After school','pack',[
  ['z gwiazdą','with a star','star','book','Na plecaku jest gwiazda.','There’s a star on the backpack.','W środku jest jedna książka.','There’s one book inside.','Na plecaku means on the backpack. Jedna agrees with książka.'],
  ['z sercem','with a heart','heart','book3','Mam plecak z sercem.','I have a backpack with a heart.','Niosę trzy książki.','I’m carrying three books.','Z sercem means with a heart. Niosę means I’m carrying something right now.'],
  ['z kwiatem','with a flower','flower','water','Mój plecak ma kwiatek.','My backpack has a little flower on it.','W środku jest tylko woda.','There’s only water inside.','Kwiatek means a little flower. Tylko means only, ruling out anything else.']
 ]],
 ['living-room','Prezenty','Whose present?','gift',[
  ['dla mamy','for Mum','pink','tea','Ten prezent jest dla mamy.','This present is for Mum.','Mama lubi herbatę.','Mum likes tea.','Dla takes the genitive, so mama becomes mamy. Herbatę is what Mum likes.'],
  ['dla taty','for Dad','teal','chocolate','Szukam prezentu dla taty.','I’m looking for Dad’s present.','W środku jest czekolada.','There’s chocolate inside.','Tata becomes taty after dla. Prezent becomes prezentu after szukam.'],
  ['dla babci','for Grandma','purple','flower','To prezent dla babci.','It’s a gift for Grandma.','W pudełku jest kwiat.','There’s a flower in the box.','Babcia changes to babci after dla. W pudełku tells you where the flower is.']
 ]],
 ['town','Dostawy','Street deliveries','box',[
  ['ul. Leśna 4','4 Leśna St','wood','bread','Paczka na Leśną pod numer cztery.','The parcel for number four on Leśna Street.','W środku jest bochenek chleba.','There’s a loaf of bread inside.','Ul. stands for ulica. Na Leśną gives the destination. Bochenek chleba means a loaf of bread.'],
  ['ul. Leśna 8','8 Leśna St','wood','cheese','Dostawa na Leśną pod numer osiem.','Delivery to number eight on Leśna Street.','W paczce jest ser.','There’s cheese in the parcel.','Paczka becomes paczce after w for a location. Osiem means eight.'],
  ['ul. Polna 4','4 Polna St','wood','butter','To paczka na Polną pod numer cztery.','It’s a parcel for number four on Polna Street.','W środku jest masło.','There’s butter inside.','Polna changes to Polną after na when naming the destination. Masło means butter.']
 ]],
 ['park','Ślady w parku','Park witnesses','bag',[
  ['przy ławce','by the bench','teal','apple','Torba leżała obok ławki.','The bag was lying beside the bench.','Było w niej jedno jabłko.','There was one apple in it.','Obok ławki and przy ławce both put the bag beside the bench. Było matches the neuter jabłko.'],
  ['nad stawem','by the pond','teal','lemon2','Torba została nad stawem.','The bag was left by the pond.','Były tam dwie cytryny.','There were two lemons there.','Nad stawem means by the pond. Były tells us there was more than one lemon.'],
  ['pod drzewem','under the tree','teal','banana','Torba leżała pod drzewem.','The bag was lying under the tree.','W torbie był banan.','There was a banana in the bag.','Drzewo becomes drzewem after pod for a location. Był matches the masculine banan.']
 ]],
 ['coffee','Poranne zamówienia','Morning pick-ups','box',[
  ['08:00','eight','wood','cookie2','Odbiór o ósmej rano.','Pick-up at eight in the morning.','W środku są dwa ciastka.','There are two biscuits inside.','O ósmej means at eight. One ciastko becomes dwa ciastka.'],
  ['08:30','eight thirty','wood','roll3','Odbiór o wpół do dziewiątej.','Pick-up at half past eight.','Zamówienie to trzy bułki.','The order is three rolls.','Wpół do dziewiątej is halfway to nine. O introduces the time of collection.'],
  ['08:45','eight forty-five','wood','cake','Jest za kwadrans dziewiąta. Czas na odbiór.','It’s a quarter to nine. Time for pick-up.','To kawałek ciasta.','It’s a slice of cake.','Za kwadrans dziewiąta means 15 minutes before nine, or 08:45.']
 ]],
 ['tram','W tramwaju','The last stop','pack',[
  ['linia 2','line 2','grey','lemon3','Plecak został w tramwaju numer dwa.','The backpack was left on tram number two.','W środku są trzy cytryny.','There are three lemons inside.','W tramwaju means on the tram. The form cytryny follows trzy, meaning three.'],
  ['linia 5','line 5','grey','lemon2','To plecak z tramwaju numer pięć.','It’s the backpack from tram number five.','W środku są dwie cytryny.','There are two lemons inside.','Z tramwaju tells you where the bag came from. Pięć identifies the tram line.'],
  ['linia 7','line 7','grey','lemon','Plecak został w siódemce.','The backpack was left on the number seven.','Została jedna cytryna.','One lemon was left.','Siódemka is an informal name for line seven. W siódemce means on the number seven.']
 ]],
 ['train','Na dworcu','The station mystery','case',[
  ['peron 1 · 09:00','platform 1 at nine','navy','book2','Walizka z pierwszego peronu, z godziny dziewiątej.','The suitcase from platform one at nine.','Są tam dwie książki.','There are two books in it.','Pierwszy peron becomes pierwszego peronu after z, meaning from. Dziewiąta is nine o’clock.'],
  ['peron 1 · 09:30','platform 1 at nine thirty','navy','water','Pierwszy peron, wpół do dziesiątej.','Platform one, half past nine.','W środku jest butelka wody.','There’s a bottle of water inside.','Wpół do dziesiątej means half past nine. Butelka wody means a bottle of water.'],
  ['peron 2 · 09:00','platform 2 at nine','navy','book','Drugi peron, dziewiąta rano.','Platform two at nine in the morning.','W walizce jest tylko jedna książka.','There’s only one book in the suitcase.','Drugi means second. Tylko jedna rules out the pair of books.']
 ]]
];
const caseGoods={
 book:['książka','book'],milk:['mleko','milk'],apple:['jabłko','apple'],roll:['bułka','roll'],
 cake:['ciasto','cake'],cookie:['ciastko','biscuit'],pear:['gruszka','pear'],water:['woda','water'],
 tea:['herbata','tea'],chocolate:['czekolada','chocolate'],flower:['kwiat','flower'],bread:['chleb','bread'],
 cheese:['ser','cheese'],butter:['masło','butter'],lemon:['cytryna','lemon'],banana:['banan','banana']
};
function caseItem(code){
  const id=code.replace(/[0-9]/g,''),n=Number(code.slice(id.length))||1;
  const [pl,en]=caseGoods[id];
  const few={book:'książki',apple:'jabłka',pear:'gruszki',roll:'bułki',cookie:'ciastka',lemon:'cytryny'};
  return {id,n,pl,en,label:n===1?pl:n+' '+few[id]};
}
function makeCases(){
  return caseFiles.map(([art,pl,title,container,rows],n)=>{
    const clues=rows.map(([tag,enTag,style,item,pl,en,more,translation,why],j)=>{
      const other=rows[(j+1)%3],last=rows[(j+(n===0?1:2))%3];
      const options=[[tag,enTag,style,item],[tag,enTag,style,other[3]],[last[0],last[1],last[2],item]];
      if(n>=3)options.push([last[0],last[1],last[2],other[3]]);
      const retry=!n&&!j?'Tu jest mleko. Gdzie są moje książki?':'';
      return {pl,en,more,translation,why,options,retry,answer:0,spoken:[pl,more,...(retry?[retry]:[])],
        result:tag+' · '+caseItem(item).label,mode:'detectives',kind:'Town Detectives',word:false};
    });
    return {art,pl,title,container,clues,shift:'detectives',pack:'cases-'+(n+1)};
  });
}

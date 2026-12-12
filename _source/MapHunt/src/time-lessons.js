// The first four rounds teach the hour forms in pairs. "Wpół do" and
// "za kwadrans" name the hour ahead, including across twelve.
const hourNames = ['dwunasta','pierwsza','druga','trzecia','czwarta','piąta','szósta','siódma','ósma','dziewiąta','dziesiąta','jedenasta'];
const hourAt = ['dwunastej','pierwszej','drugiej','trzeciej','czwartej','piątej','szóstej','siódmej','ósmej','dziewiątej','dziesiątej','jedenastej'];

function simpleHours(minute, hours) {
  return hours.map(hour=>{
    const current=hour%12, next=(current+1)%12, to=next||12;
    const names=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
    const base=hourNames[current], after=hourAt[current], ahead=hourAt[next];
    const [phrase,english,why] = {
      0:[base,`${names[current]} o’clock`,`Jest ${base} states the time. To say “at ${hour}”, use o ${after}.`],
      15:[`kwadrans po ${after}`,`quarter past ${names[current]}`,`Kwadrans is 15 minutes. Po means past, so ${base} becomes po ${after}.`],
      30:[`wpół do ${ahead}`,`half past ${names[current]}`,`Wpół do ${ahead} means halfway to ${to}. Go back 30 minutes from ${to} o’clock.`],
      45:[`za kwadrans ${hourNames[next]}`,`quarter to ${names[next]}`,`Za kwadrans means in 15 minutes. It will be ${hourNames[next]} (${to} o’clock) then.`]
    }[minute];
    return [hour*100+minute,`Jest ${phrase}.`,`It’s ${english}.`,why];
  });
}
function makeTimeStages(){
  const lessons=[
    ['Pełne godziny','Full hours',12,simpleHours(0,[7,3,1,9,5,12])],
    ['Wpół do','Half past',12,simpleHours(30,[7,2,10,6,11,12])],
    ['Kwadrans po','Quarter past',12,simpleHours(15,[7,1,4,8,12,10])],
    ['Za kwadrans','Quarter to',12,simpleHours(45,[7,2,6,10,11,12])],
    ['Minuty','Minutes',12,[
      [905,'Jest pięć po dziewiątej.','It’s five past nine.','Pięć po means five minutes after the hour. Dziewiątej gives the starting hour.'],
      [410,'Jest dziesięć po czwartej.','It’s ten past four.','Dziesięć is ten. Po czwartej means after four.'],
      [820,'Jest dwadzieścia po ósmej.','It’s twenty past eight.','Dwadzieścia means twenty. Count forward from eight.'],
      [655,'Jest za pięć siódma.','It’s five to seven.','Za pięć means in five minutes. Subtract five minutes from seven.'],
      [1050,'Jest za dziesięć jedenasta.','It’s ten to eleven.','Za dziesięć gives the time left until eleven. The minute hand points to 10.'],
      [1240,'Jest za dwadzieścia pierwsza.','It’s twenty to one.','Za dwadzieścia means in twenty minutes. Here pierwsza is the next hour.']
    ]],
    ['Pory dnia','Morning and evening',24,[
      [700,'Jest siódma rano.','It’s seven in the morning.','Rano means in the morning. Use the first half of the day.'],
      [1900,'Jest siódma wieczorem.','It’s seven in the evening.','Wieczorem means in the evening. Add 12 to seven for the 24-hour clock.'],
      [1430,'Jest wpół do trzeciej po południu.','It’s half past two in the afternoon.','Wpół do trzeciej is halfway to three. Po południu puts it after noon.'],
      [100,'Jest pierwsza w nocy.','It’s one at night.','W nocy means at night. One at night is already after midnight.'],
      [1200,'Jest południe.','It’s noon.','Południe is midday, the beginning of the second half of the day.'],
      [0,'Jest północ.','It’s midnight.','Północ is midnight. A new day starts at 00:00.']
    ]],
    ['Czas urzędowy','The 24-hour clock',24,[
      [1300,'Jest trzynasta.','It’s 13:00.','Trzynasta is the thirteenth hour, one in the afternoon.'],
      [1530,'Jest piętnasta trzydzieści.','It’s 15:30.','Say the hour first, then the minutes. Piętnasta is 3 pm and trzydzieści is thirty.'],
      [1615,'Jest szesnasta piętnaście.','It’s 16:15.','Szesnasta is four in the afternoon. Piętnaście means fifteen minutes.'],
      [1845,'Jest osiemnasta czterdzieści pięć.','It’s 18:45.','Czterdzieści pięć is forty-five. Another way to say this is za kwadrans siódma wieczorem.'],
      [2120,'Jest dwudziesta pierwsza dwadzieścia.','It’s 21:20.','Dwudziesta pierwsza gives the hour, 21. The last word, dwadzieścia, gives the minutes.'],
      [2350,'Jest dwudziesta trzecia pięćdziesiąt.','It’s 23:50.','Dwudziesta trzecia means 11 pm. Pięćdziesiąt is fifty, ten minutes before midnight.']
    ]],
    ['Mój poranek','Morning routine',12,[
      [700,'Wstaję o siódmej.','I get up at seven.','Jest siódma tells the time. After o (at), siódma changes to siódmej. Wstaję comes from wstawać.','wake'],
      [715,'Myję włosy kwadrans po siódmej.','I wash my hair at quarter past seven.','Myję comes from myć, to wash. Kwadrans po siódmej adds fifteen minutes to seven.','hair wash'],
      [730,'Czeszę włosy o wpół do ósmej.','I comb my hair at half past seven.','Czeszę comes from czesać. O wpół do ósmej means at the halfway point to eight.','hair comb'],
      [800,'Jem śniadanie o ósmej.','I eat breakfast at eight.','Jem is the “I” form of jeść. O ósmej tells you when breakfast happens.','bread eat'],
      [810,'Piję kawę dziesięć po ósmej.','I drink coffee at ten past eight.','Piję means I drink. Kawa becomes kawę as the object of the verb.','coffee drink'],
      [830,'Jadę tramwajem o wpół do dziewiątej.','I take the tram at half past eight.','Jadę means I travel by vehicle. Tramwajem means by tram. Dziewiątej names the hour ahead.','tram ride']
    ]],
    ['Na dworcu','Catch the train',12,[
      [815,'Jadę na dworzec kwadrans po ósmej.','I go to the station at quarter past eight.','Na dworzec gives the destination. Po ósmej counts forward from eight.','tram ride'],
      [830,'Kupuję bilet o wpół do dziewiątej.','I buy a ticket at half past eight.','Kupuję bilet means I buy a ticket. Wpół do dziewiątej is thirty minutes before nine.','ticket'],
      [845,'Za kwadrans dziewiąta.','It’s quarter to nine.','You can leave out jest. There are fifteen minutes until dziewiąta, nine o’clock.','ticket'],
      [855,'Jest za pięć dziewiąta. Wsiadam do pociągu.','I board the train at five to nine.','Wsiadam means I get on. After do, pociąg changes to pociągu. Five minutes remain until nine.','train board'],
      [900,'Pociąg odjeżdża o dziewiątej.','The train leaves at nine.','Odjeżdża means departs. At nine is o dziewiątej, while nine o’clock is dziewiąta.','train ride'],
      [1030,'Wysiadam o wpół do jedenastej.','I get off at half past ten.','Wysiadam is the opposite of wsiadam. Wpół do jedenastej is halfway to eleven.','train exit']
    ]],
    ['Dzień z liskiem','A day with the fox',24,[
      [630,'Budzę się o wpół do siódmej rano.','I wake up at half past six in the morning.','Budzę się means I wake up. Rano tells you this is the morning, halfway to seven.','wake'],
      [745,'Jest za kwadrans ósma rano. Jem śniadanie.','I eat breakfast at quarter to eight in the morning.','Za kwadrans ósma counts back fifteen minutes from eight. Śniadanie means breakfast.','bread eat'],
      [910,'Jadę pociągiem o dziewiątej dziesięć.','I take the train at 09:10.','O dziewiątej gives the hour. Dziesięć adds ten minutes. Pociągiem means by train.','train ride'],
      [1315,'Jem obiad o trzynastej piętnaście.','I eat lunch at 13:15.','O trzynastej is at one in the afternoon. Add piętnaście for a quarter past.','soup eat'],
      [1730,'Spaceruję o wpół do szóstej po południu.','I take a walk at half past five in the afternoon.','Spaceruję comes from spacerować, to take a walk. Halfway to six in the afternoon is 17:30.','woods walk'],
      [2200,'Idę spać o dwudziestej drugiej.','I go to bed at 22:00.','Idę spać means I go to bed. After o, both parts change from dwudziesta druga to dwudziestej drugiej.','sofa sleep']
    ]]
  ];
  return lessons.map(([pl,title,cycle,rows],i)=>({
    art:'town', pack:'time-'+(1+Math.floor(i/2)), time:true, picture:false, pl,title,cycle,
    clues:rows.map(([hhmm,pl,en,why,scene])=>({
      mode:'setTime',kind:'Time Hunt',word:false,pl,en,why,scene,spoken:[pl],
      answer:(Math.floor(hhmm/100)%cycle)*60+hhmm%100
    }))
  }));
}
function timeLabel(value, cycle) {
  const hour=Math.floor(value/60);
  return (cycle===12?hour||12:String(hour).padStart(2,'0'))+':'+String(value%60).padStart(2,'0');
}

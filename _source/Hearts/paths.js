// Each pair uses a target in two situations. The optional fourth item
// switches the first response to an unlabeled object choice.
function goal(label,places,items){return {label,places,items}}
const COURSES=[
  goal('Getting to know someone',['cafe','park'],[
    ['imię','Jak masz na imię?|What’s your name?','Mam na imię Ola.|My name is Ola.'],
    ['miło','Miło cię poznać.|Nice to meet you.','Miło cię widzieć!|Good to see you!'],
    ['znasz','Czy znasz mojego brata?|Do you know my brother?','Znasz już moją koleżankę?|Have you met my friend yet?'],
    ['to','To jest Alex.|This is Alex.','To moja koleżanka Ola.|This is my friend Ola.']
  ]),
  goal('Food and drink',['cafe','kitchen'],[
    ['kawę','Przygotuj kawę.|Prepare coffee.','Masz ochotę na kawę?|Would you like some coffee?',0],
    ['mleko','Poproszę mleko.|Milk, please.','Podgrzej mleko.|Heat the milk.',4],
    ['kakao','Przygotuj kakao.|Prepare hot cocoa.','Wpadnij na kakao.|Come over for cocoa.',5],
    ['herbatę','Przygotuj herbatę.|Prepare tea.','Zrobić ci herbatę?|Shall I make you some tea?',1],
    ['wodę','Przygotuj wodę.|Prepare water.','Wolisz wodę czy sok?|Do you prefer water or juice?',2],
    ['sok','Przygotuj sok.|Prepare juice.','Mam świeży sok.|I have fresh juice.',3]
  ]),
  goal('Prices and gifts',['market','shop'],[
    ['cztery','Razem cztery złote.|Total · 4 zł','Herbata kosztuje cztery złote.|The tea costs 4 zł.'],
    ['pięć','Razem pięć złotych.|Total · 5 zł','Mam pięć złotych na pocztówkę.|I have 5 zł for a postcard.'],
    ['osiem','Razem osiem złotych.|Total · 8 zł','Miód kosztuje osiem złotych.|The honey costs 8 zł.'],
    ['dwanaście','Razem dwanaście złotych.|Total · 12 zł','Za płytę zapłacę dwanaście złotych.|I’ll pay 12 zł for the record.']
  ]),
  goal('Making plans',['home','tram'],[
    ['jutro','Może jutro?|Maybe tomorrow?','Przełóżmy to na jutro.|Let’s move it to tomorrow.'],
    ['czas','Masz dziś czas?|Do you have time today?','Mamy jeszcze czas na kawę.|We still have time for coffee.'],
    ['szóstej','Spotkajmy się o szóstej.|Let’s meet at six.','O szóstej nie zdążę.|I won’t make it by six.'],
    ['później','Zadzwonię później.|I’ll call later.','Tramwaj się spóźnia. Będę później.|The tram is late. I’ll be there later.']
  ])
];
const LESSONS=COURSES.flatMap((c,w)=>c.items.map(([key,a,b,image])=>({w,key,lines:[a,b],image})));
function pathLines(speak){
  for(const l of LESSONS)speak(COACH,l.lines);
}

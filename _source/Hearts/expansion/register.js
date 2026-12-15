// The handoff supplies the opening question. Each authored route keeps a
// chapter-two decision, a separate phone thread, and two year-end outcomes.
const ROUTES={
 roza:{
  place:'hall',traits:['Magnetic','Frank','Restless'],gift:'roses',wish:'Can you bring back the midnight tango without taking the lead?',
  secret:'The only person who ever asked her to follow was her first dance partner. They lost touch years ago.',
  object:'A red dance card',drawing:'a rose',start:'Cześć, jestem Róża.|Hi, I’m Róża.',
  hook:'The music cuts out just before the turn. Róża finishes it anyway, then offers you her hand.',
  choice:'The midnight class has lost its venue. Out on the square there is a busker. Upstairs there is a ballroom with a broken turntable.',
  paths:['The accordion player holds the last note as you cross the cobbles.','Your heels set the tempo on the parquet.'],
  twist:'In the silence Róża hesitates. She admits she has forgotten how to let someone else lead.',
  outing:'She slides a red card across the table. Every dance is taken except the one at midnight.',
  finish:'Róża shuts her eyes for the turn. You pause. She waits a beat, smiling, then follows you across the floor.',
  friend:'Every Friday you switch partners at midnight. Róża teaches the entire class to follow.',
  love:'At midnight, even in a crowded kitchen, she offers you her hand. You still leave that one beat empty.',
  thread:'Her old partner has sent two tickets to a tango festival. Róża keeps typing and erasing a reply.',
  concern:'You offer to write back for her. The typing dots vanish.',
  title:'Midnight, somewhere',solo:'You dance the first number as a guest. Someone else gets to count to four.'
 },
 nika:{
  place:'tram',traits:['Witty','Daring','Private'],gift:'record',wish:'What if the only thing your new song needs is your own voice?',
  secret:'Her best melody lives in a voice memo called Shopping List. She has never sung it in public.',
  object:'A blue demo cassette',drawing:'a cassette',start:'Hej, jestem Nika.|Hi, I’m Nika.',
  hook:'Nika lifts one side of her headphones to your ear. A perfect chord rings out as the tram rounds the corner.',
  choice:'The club needs her demo by dawn. You have enough battery for one more recording.',
  paths:['A tram bell rings in the key of the mystery chord.','Nika hums one note close to the microphone.'],
  twist:'When she mutes the tram track the chord is still there. She has been singing along in every take.',
  outing:'At soundcheck she turns off the stage lights. There is a second microphone beside hers.',
  finish:'For the encore she sings Shopping List. Halfway through, the whole room knows the tune.',
  friend:'You run an open mic on the last Thursday of the month. The first act always gets a round of applause before they sing.',
  love:'She slips a private mix into your coat pocket. At the end you hear two voices falling helplessly into laughter.',
  thread:'Nika sends you a rough mix with thirty seconds of silence at the end.',
  concern:'You cut the silence. She was saving the space for you.',
  title:'One take left',solo:'You put your own name beside Vocals on the sleeve. The ink smudges a little.'
 },
 daria:{
  place:'river',traits:['Warm','Decisive','Playful'],gift:'map',wish:'Can you trust someone else to steer for one crossing?',
  secret:'She bought both tickets with her first wage. For seven summers she has given away every day off.',
  object:'A ticket stamped twice',drawing:'a boat',start:'Cześć, jestem Daria.|Hi, I’m Daria.',
  hook:'Daria ties up the boat with a neat flick of her wrist. A pair of paper tickets flutters out of her jacket.',
  choice:'A relief skipper offers to cover one crossing. You can take the first ferry of the day or the last.',
  paths:['Coffee steams between you as the mist lifts off the water.','Under one blanket you watch the windows turn gold.'],
  twist:'The boat leaves on time. Daria reaches for a rope out of habit, then takes your hand instead.',
  outing:'From the passenger bench a painted heart appears beneath the bridge. She has passed it a thousand times facing the other way.',
  finish:'She punches both tickets and pins the timetable for her first regular day off above the wheel.',
  friend:'You start a Sunday passenger club for everyone who spends the week getting other people home.',
  love:'There are two names on the cabin door and two seats reserved on the Sunday ferry.',
  thread:'Her crew has made a holiday rota. Daria has put her own name in every empty box.',
  concern:'You cross out her name without checking who will take the helm.',
  title:'Off duty',solo:'You spend a whole Sunday reading on the bank. Every passing skipper waves.'
 },
 jagna:{
  place:'park',traits:['Perceptive','Patient','Romantic'],gift:'tea',wish:'Can you bottle the scent of a summer storm before the greenhouse closes?',
  secret:'The greenhouse was the last place her grandmother could still recognise by scent.',
  object:'A glass scent vial',drawing:'a jasmine flower',start:'Hej, jestem Jagna.|Hi, I’m Jagna.',
  hook:'Jagna holds a paper strip beneath your nose. For a second the dry pavement smells like rain.',
  choice:'The blend needs one more note. On the bench sit a mint cutting and a little jar from the rooftop hives.',
  paths:['Crushed mint cools your fingertips.','A thread of honey shines on the glass.'],
  twist:'A shower rattles the roof. Jagna laughs. The missing smell is the wet clay of the pots.',
  outing:'She dabs the new blend onto your wrist. You both lean in, close enough to forget what you were about to say.',
  finish:'She sets the bottle beside an empty terracotta pot. The name on the label is her grandmother’s address.',
  friend:'You host a scent exchange at the market. The first visitor brings an old wooden pencil.',
  love:'When the first drops hit the window, you leave the washing out and go together to smell the rain.',
  thread:'Jagna asks for help naming a scent that belongs to a single afternoon.',
  concern:'You suggest selling the whole batch. She quietly puts one bottle aside.',
  title:'The missing note',solo:'You keep the first bottle for yourself and open the studio windows to the rain.'
 },
 witek:{
  place:'hall',traits:['Gentle','Methodical','Nostalgic'],gift:'record',wish:'Can you put a name to the waltz your parents danced to before the kettle boiled?',
  secret:'His father remembers the steps, but has stopped dancing since the kitchen was sold.',
  object:'A handwritten record sleeve',drawing:'a record',start:'Cześć, jestem Witek.|Hi, I’m Witek.',
  hook:'Witek lifts the needle. The kettle in the shop whistles in exactly the right key.',
  choice:'Two leads survive. A street musician knows the chorus and a radio producer may have the original tape.',
  paths:['The street musician taps out the rhythm on a railing.','You take the night bus to the old radio studio.'],
  twist:'On the recording, a child counts in the band. Witek recognises his own voice.',
  outing:'He clears an aisle between the jazz records. There’s barely room for two.',
  finish:'His father arrives, takes off his coat and counts three steps. The missing tune was a family improvisation.',
  friend:'Wednesday evenings become a listening club. His father always gets the first dance.',
  love:'You keep one square of kitchen floor free for the waltz, no matter how many boxes of records come home.',
  thread:'A cardboard sleeve has three tiny shoe prints on it. Witek wants to show you what is inside.',
  concern:'You put the sleeve in the shop window before asking him.',
  title:'Kitchen radio',solo:'You file the waltz under its new title, Home, and turn the shop sign to open.'
 },
 pola:{
  place:'river',traits:['Precise','Quiet','Adventurous'],gift:'book',wish:'You have two folding chairs and one clear patch of sky. Who will wait for the clouds to move?',
  secret:'Her best star chart is a paper napkin her grandmother drew by torchlight.',
  object:'A pocket star chart',drawing:'a constellation',start:'Hej, jestem Pola.|Hi, I’m Pola.',
  hook:'Pola turns the planetarium lights down. One little point stays bright above the exit.',
  choice:'The forecast gives you twelve minutes of clear sky. The pedestrian bridge is high, the park is dark.',
  paths:['The bridge trembles under the last tram. A bright point stands still.','You let your eyes adjust beside the pond. A point of light doubles in the water.'],
  twist:'It is the first star Pola found with her grandmother. The second chair has been empty for a long time.',
  outing:'She sets both chairs in the grass and unfolds a blue blanket across the gap.',
  finish:'The clouds close in. Pola draws the whole sky from memory on the back of a receipt, with two chairs in the corner.',
  friend:'A row of borrowed chairs lines the river on clear Fridays. You bring the tea.',
  love:'A pair of folding chairs lives by your front door. On cloudy nights you count illuminated windows instead.',
  thread:'Pola has written a midnight tour for people who work during the day.',
  concern:'You advertise the tour before she has tested the route.',
  title:'The night tour',solo:'You set up the spare chair at the planetarium. The next visitor gets to choose a star.'
 },
 anka:{
  place:'park',traits:['Bold','Patient','Competitive'],gift:'bottle',wish:'Your first student wants to quit. Can you tell the true story of the bench that taught you to stop?',
  secret:'The scratch on the promenade bench came from her very first lesson. She was the pupil.',
  object:'A brass skate charm',drawing:'a skate',start:'Cześć, mam na imię Anka.|Hi, my name is Anka.',
  hook:'Anka rolls backwards past the bench, then stops on a chalk line as thin as a shoelace.',
  choice:'The first class needs a place to practise stopping. There is a quiet path or a stretch by the water.',
  paths:['The quiet path is covered in chestnuts. You sweep it together.','You mark a stopping line along the river with blue chalk.'],
  twist:'A pupil points at the dent in the bench. Anka admits who made it. The pupil finally laughs.',
  outing:'Anka holds out a paw. For once she would like someone else to set the pace.',
  finish:'The pupil stops exactly on the line. Anka takes a bow and gives the old bench a very serious handshake.',
  friend:'Every Sunday you help beginners draw their own finish lines. The bench retires undefeated.',
  love:'Your first lap together becomes the route home. At the bench you always stop for a kiss.',
  thread:'Anka shows you an old video of her first lesson. The last three seconds are missing.',
  concern:'You suggest showing the clip to the class. She closes the laptop.',
  title:'The missing seconds',solo:'You stop beside the river, exactly where you planned to, and stay to watch the water.'
 },
 felek:{
  place:'bistro',traits:['Playful','Generous','Fussy'],gift:'honey',wish:'Your niece shaped every dumpling like the sun. Can you find the sweet ones before lunch?',
  secret:'He keeps the uneven dumplings because his niece insists those have the most room for filling.',
  object:'A sun-shaped pastry cutter',drawing:'a little sun',start:'Dzień dobry, jestem Felek.|Hello, I’m Felek.',
  hook:'A tray of identical little suns cools by the window. Felek has misplaced the labels.',
  choice:'The mystery batch needs a test. You could ask the market vendor or take a sample to the café.',
  paths:['The vendor spots the purple juice on a paper bag.','A small purple fingerprint appears on a café saucer.'],
  twist:'His niece invented a code after all. Count the rays. The blueberry suns have seven.',
  outing:'The lunch queue is gone. Felek sets the smallest table in the kitchen for two.',
  finish:'He folds the first seven-pointed sun himself. His niece stamps the new menu with a floury thumb.',
  friend:'You help run a Sunday dumpling workshop. The smallest chef leads the folding lesson.',
  love:'The kitchen calendar is covered in tiny suns. Seven rays mean dinner together after closing.',
  thread:'Felek shows you a child’s drawing of the family restaurant. There is no name above the door.',
  concern:'You print a menu with his name alone. He points to the second chef in the drawing.',
  title:'Two chefs',solo:'You hang a new sign in Praga. A tiny painted sun sits just above your niece’s initials.'
 }
};
const PROJECT_ARCS={
 nina:['street','map','Canary post','A blue enamel number','a feather','You follow the bird past three blue doors.','A postman points out the gate behind the fountain.','The canary sings above a freshly painted gate.','The residents put your new number on the gate.'],
 lila:['cafe','tea','Tea for two','A glazed cup','a teacup','Lila sets out lemon slices on a painted dish.','She puts a little coffee pot on the windowsill.','The second cup has your favourite flower inside.','You leave a pair of handmade cups for the next visitors.'],
 radek:['river','goggles','The missing passenger','A heron pennant','a heron','You scan the water under the bridge.','A very long beak dips into view over his shoulder.','The heron returns with a fish.','A painted heron joins the ferry timetable.'],
 maks:['park','honey','Tomorrow’s flavour','A painted ice cream sign','an ice cream cone','Raspberry juice stains the tasting spoons.','The hazelnuts are hiding under the napkins.','The first customer asks for a second scoop.','Your flavour gets a place on the cart.'],
 tola:['hall','record','The answering whistle','A jazz poster','a saxophone','The radio archive has an old recording.','A family lullaby supplies the missing notes.','A stranger in the back row knows the harmony.','You hear your six notes open the next concert.'],
 mila:['street','ink','A portrait in return','A miniature canvas','a paintbrush','You find the woman mixing blue paint.','You take a painting upstairs and knock.','The little easel holds a portrait of Mila.','The two paintings hang side by side in the square.'],
 klara:['park','book','A sunny corner','A courtyard model','a chessboard','Eight neighbours test the long bench.','A child brings a tin of chess pieces.','A shaft of sunlight falls across the model.','The neighbours open the courtyard together.'],
 olek:['river','record','The last chorus','A ferry songbook','a guitar','The passengers sing the last two words.','The skipper starts clapping along.','The horn sounds on the final beat.','The chorus is printed on the back of the ferry tickets.']
};
const NEW_PROFILES={
 roza:['#ad3149','ola','vinyl','vinyl','roses record tea cake','Curvy'],
 nika:['#196b87','kasia','vinyl','lamp','record film tea ink','Athletic'],
 daria:['#b56526','maja','sky','chair','map bottle postcard dinner','Curvy'],
 jagna:['#32775d','maja','tea','plant','tea seeds roses honey','Tall'],
 witek:['#915683','bruno','vinyl','vinyl','tea record book cake','Broad'],
 pola:['#4967a7','maja','sky','lamp','film map book tea','Slender'],
 anka:['#ce563f','kasia','cards','chair','goggles bottle map cake','Athletic'],
 felek:['#af644a','bruno','tea','table','honey dinner tea cake','Stocky'],
 nina:['#bf6240','ola','sky','chair','map postcard bottle','Lean'],
 lila:['#8c739f','maja','tea','pot','tea roses book','Soft'],
 radek:['#54738a','leon','sky','lamp','goggles film map','Tall'],
 maks:['#76a28f','bruno','cards','table','cake honey tea','Compact'],
 tola:['#8d4a65','kasia','vinyl','vinyl','record tea roses','Petite'],
 mila:['#bf7247','ola','tv','lamp','film ink postcard','Compact'],
 klara:['#498577','maja','cards','plant','book map seeds','Tall'],
 olek:['#97622e','leon','vinyl','vinyl','book record tea','Lean']
};

// The first two answers map to the two branches in paths. Later messages
// refer to the branch actually taken, even after reloading the save.
const CROSSROADS={
 roza:["Gdzie tańczymy?|Where shall we dance?","Na placu.|In the square.","W sali.|In the hall.","Tu słychać miasto.|You can hear the city here.","Zamknę drzwi.|I’ll close the door.","That hesitation","The last dance","Follow me","You listen while she records a short invitation in her own voice."],
 nika:["Co nagramy?|What shall we record?","Dzwonek tramwaju.|The tram bell.","Twój głos.|Your voice.","Czekamy na tramwaj.|We’re waiting for the tram.","Tylko się nie śmiej.|Just don’t laugh.","The hidden harmony","Soundcheck","Shopping List","You fill the space with a recording of your two sets of footsteps."],
 daria:["Kiedy płyniemy?|When shall we sail?","O świcie.|At dawn.","O zachodzie słońca.|At sunset.","Wezmę kawę.|I’ll bring coffee.","Wezmę koc.|I’ll bring a blanket.","Facing backwards","Under the bridge","A free Sunday","The crew swaps shifts over tea. Daria circles Sunday herself."],
 jagna:["Czego brakuje?|What’s missing?","Liści mięty.|Mint leaves.","Kropli miodu.|A drop of honey.","Rozetrzyj liście.|Rub the leaves.","Wystarczy kropla.|One drop is enough.","The clay pots","On your wrist","First rain","You wrap the first bottle in tissue and leave the label blank for her."],
 witek:['Kogo zapytamy?|Who shall we ask?','Muzyka na ulicy.|The musician in the street.','W radiu.|At the radio station.','Muzyk zna refren.|The musician knows the chorus.','W radiu mają nagranie.|They have a recording at the radio station.','That little voice','Room for three steps','Side A','The radio host agrees to play the family tape only after everyone says yes.'],
 pola:['Skąd będzie lepiej widać?|Where will we get a better view from?','Z mostu.|From the bridge.','Z parku.|From the park.','Na moście wieje.|It’s windy on the bridge.','W parku jest ciemno.|It’s dark in the park.','A sky for two','The second chair','Paper stars','You walk the route together after work. Pola decides to invite six people for the first tour.'],
 anka:['Gdzie zaczniemy?|Where shall we start?','Na ścieżce.|On the path.','Nad rzeką.|By the river.','Ścieżka jest wolna.|The path is clear.','Mam kredę.|I have some chalk.','A familiar dent','Set the pace','The final stop','You put the laptop away. Anka tells the class about the bench in her own words.'],
 felek:['Dokąd idziemy?|Where are we going?','Na targ.|To the market.','Do kawiarni.|To the café.','Na targu są jagody.|There are blueberries at the market.','W kawiarni jest ślad.|There’s a clue at the café.','Seven rays','After closing','A signature in flour','You leave room on the sign. His niece signs her name in yellow paint.']
};
const SOCIAL={
 roza:['kasia',2,'ola',1,'kasia',1,'kasia'],nika:['alex',1,'kasia',2,'leon',0,'ola'],
 daria:['franek',1,'leon',3,'maja',0,'franek'],jagna:['maja',1,'bruno',1,'maja',0,'maja'],
 witek:['kasia',3,'kasia',2,'kasia',0,'leon'],pola:['alex',1,'iga',1,'maja',0,'maja'],
 anka:['franek',0,'leon',1,'franek',1,'tadek'],felek:['bruno',1,'bruno',3,'bruno',1,'bolek'],
 nina:['ola',3,'leon',3,'maja',0,'zofia'],lila:['maja',1,'bruno',1,'maja',0,'maja'],
 radek:['franek',1,'alex',1,'maja',0,'franek'],maks:['maja',3,'bruno',1,'bruno',1,'zofia'],
 tola:['kasia',2,'kasia',1,'kasia',1,'kasia'],mila:['alex',3,'maja',1,'iga',0,'maja'],
 klara:['iga',1,'leon',3,'maja',0,'tadek'],olek:['kasia',3,'kasia',2,'kasia',1,'bruno']
};
const bilingual=x=>x.pl+'|'+x.en;
for(const [id,source] of Object.entries(ARRIVALS)){
  const [color,,night,furniture]=NEW_PROFILES[id],r=ROUTES[id],p=PROJECT_ARCS[id];
  const {name,animal,voice,gender,age,job,bio,title}=source;
  const person={name,animal,voice,gender,age,job,bio,color,arrival:true,drawing:r?.drawing||p[4]};
  CITIZENS[id]=person;
  const q=bilingual(source.question),a=source.choices.map(x=>bilingual(x.answer)),b=source.choices.map(x=>bilingual(x.reply));
  const [x,i,y,j,z,k,food]=SOCIAL[id];
  CHATS[id]=[chat('arrival',q,a[0],b[0],a[1],b[1]),CHATS[x][i],CHATS[y][j]];
  REPLIES[id]=a;AFTER[id]=b;
  const day=Object.keys(ARRIVALS).indexOf(id)%7;
  CALL_DAYS[id]=[day,(day+3)%7];
  const decor=Object.values(TASTE).find(t=>t[1]===furniture);
  TASTE[id]=[TASTE[food][0],furniture,decor[2],TASTE[food][3]];
  NIGHT_TASTE[id]=[night,NIGHT_TASTE.ola[1],NIGHT_TASTE.maja[2],NIGHT_TASTE.leon[3],
    NIGHT_TASTE.leon[4],NIGHT_TASTE.maja[5],NIGHT_TASTE.leon[6],NIGHT_TASTE.ola[7]];
  GOODNIGHT[id]=EXTRA.lines[13];
  LATE_TALKS[id]=[LATE_TALKS[z][k],z==='maja'?LATE_TALKS.kasia[0]:LATE_TALKS.maja[0]];
  if(!r){
    PAL_IDS.push(id);
    NEIGHBOURS[id]=Object.assign(person,{favourite:p[1],reward:p[3],arc:p.slice(5),
      lines:[q,NOTES.askHelp,EXTRA.lines[8],EXTRA.lines[3],EXTRA.lines[13]]});
    PROJECTS[id]=[p[2],p[0],q,EXTRA.lines[14],bio,p[3]];
    PROJECT_RESULT[id]=p.slice(5,7);
    continue;
  }
  IDS.push(id);
  CAST[id]=Object.assign(person,{traits:r.traits,gift:r.gift,wish:r.wish,secret:r.secret,bond:r.thread,
    keepsake:r.object,role:r.solo,coats:['Daytime','Summer','Ballroom','Gym','Pool','Winter']});
  const [ask,left,right,first,second,turn,invite,end,fix]=CROSSROADS[id];
  const line=EXTRA.lines;
  STORIES[id]=[
    scene(r.place,title,r.hook,r.start,q,'Listen for the question, then try one of the two answers.',
      answer(a[0],b[0],en(b[0])),answer(a[1],b[1],en(b[1]))),
    scene(r.place,r.title,r.choice,NOTES.askHelp,ask,'Each reply points to a different lead.',
      answer(left,first,r.paths[0]),answer(right,second,r.paths[1])),
    scene(r.place,turn,r.paths.map(path=>path+' '+r.twist),NOTES.time,'Zostaniesz ze mną?|Will you stay with me?',
      '[Ze mną] means with me. Listen for it in invitations too.',
      answer(line[6],line[14],r.secret),answer(line[2],line[7],name+' reaches for your paw and holds it a little longer.')),
    scene(r.place,invite,r.outing,'Jutro mam wolne.|I have tomorrow off.','Co robimy wieczorem?|What are we doing this evening?',
      '[Wieczorem] means in the evening.',
      answer('Chodźmy na spacer.|Let’s go for a walk.',line[1],'You take a slow walk and trade stories about the neighbourhood.'),
      answer('Zapraszam cię na randkę.|I’m asking you out on a date.',line[12],name+' smiles and puts the evening in the calendar.')),
    scene(r.place,end,r.paths.map(path=>path+' '+r.finish),line[8],'Podoba ci się?|Do you like it?',
      '[Podoba mi się] is a way of saying I like it.',
      answer('Bardzo mi się podoba.|I like it very much.',line[14],r.object+' finds a place of honour on your shelf.'),
      answer('Dziękuję!|Thank you!',line[1],name+' writes the date on the back of your keepsake.'))
  ];
  EXTRA.endings[id]={lines:[line[14]],echoes:r.paths,friend:r.friend,love:r.love};
  MOMENTS[id]={first:r.paths,steady:r.outing,love:r.twist,home:r.love,ball:r.finish};
  QUIET_DATES[id]=[[invite,r.outing,CHATS[id][1]],[title,r.hook,CHATS[id][2]]];
  THREADS[id]={title:r.title,place:r.place,route:[first,second],secret:NOTES.time,
    conflict:THREADS.ola.conflict,repair:'Zacznijmy od nowa.|Let’s start again.',task:q,echo:b,
    friends:line[3],love:line[2],setup:r.thread,tension:r.concern,fix,memory:b.map(en),ending:[r.friend,r.love],object:r.object};
}
function restoreContacts(saved){
  const fresh=newGame(saved.me,saved.wear,saved.seed);
  for(const field of ['friends','pals']){
    saved[field]??={};
    for(const [id,entry] of Object.entries(fresh[field]))saved[field][id]??=entry;
  }
}

// One shared outing per pair, playable from either side. Use the venue’s
// spoken question and answers, with a different story for each pairing.
const NEW_OUTINGS=[
 ["roza","alex","street","One long exposure","In the photograph everyone crossing Castle Square is a blur except the two of you, caught perfectly still between steps."],
 ["roza","ola","cafe","A lesson in foam","Two hearts float in the coffee. A turn of the saucer brings their points together."],
 ["roza","bruno","bakery","Flour on the floor","A trail of white footprints leads to the oven and back again. A small crowd is trying to learn the steps."],
 ["roza","kasia","hall","The bow and the heel","The violin goes quiet halfway through a phrase. One sharp tap completes it. The audience asks for another."],
 ["roza","leon","tram","The turning loop","At the terminus the driver opens every door. A tango drifts in from the square just as the tram starts to sway."],
 ["roza","maja","florist","A rose for the wallflowers","Every guest still sitting at the edge of the floor gets a rose and a handwritten invitation to dance."],
 ["roza","witek","market","The wrong speed","A tango played too slowly sounds unbearably sad. The stallholder turns a dial and you barely keep up."],
 ["roza","pola","river","A line to the moon","A path of light on the river runs straight to the toe of a red shoe. It moves with every step."],
 ["roza","anka","park","Glide and pivot","The chalk arrows for a tango cross a row of little orange cones. By dusk the skaters are moving in pairs."],
 ["roza","felek","bistro","Table for a turn","You push two tables together for a party of six. The empty space left behind is just big enough for a dance."],
 ["nika","alex","street","Light meter","Each click of the shutter finds a different colour in the neon sign. Played in order the clicks make a beat."],
 ["nika","ola","cafe","Double shot","Two short bursts of steam and a tap on the counter make an irresistible loop. The queue starts nodding along."],
 ["nika","bruno","bakery","Rise time","A row of kitchen timers goes off in descending order. You keep the recording and share the first hot roll."],
 ["nika","kasia","hall","Strings attached","One violin note travels through a tiny blue box. Five seconds later it comes back as a whole orchestra."],
 ["nika","leon","tram","The quiet carriage","At the end of the line the engine falls silent. On the recording there is a softly whispered poem."],
 ["nika","maja","florist","A record in bloom","Tiny microphones clipped to tulips pick up the rustle of paper as the last bouquet goes out the door."],
 ["nika","witek","market","Hidden groove","The needle reaches the centre of a scratched single and stays there. The same three notes sound better every time."],
 ["nika","pola","river","A satellite passes","You hold a note for as long as a moving point of light stays in sight. It takes both of you to finish."],
 ["nika","anka","park","Wheel music","Four different paving stones make four different pitches. The new chorus is a lap around the fountain."],
 ["nika","felek","bistro","Kitchen remix","A spoon hits a glass and a lid rattles. Someone in the dining room asks for the name of the track."],
 ["nika","roza","hall","An electric tango","The bass drops out for one beat. Two heels take its place and the whole room turns at once."],
 ["daria","alex","river","Half a bridge","The reflection makes a perfect circle with the bridge. You have one second to catch a boat in the middle."],
 ["daria","ola","cafe","Coffee afloat","Two cups cross the river without spilling a drop. Just as you reach dry land you both start laughing."],
 ["daria","bruno","bakery","Port and starboard","A basket of boat-shaped rolls comes out of the oven. One carries a tiny flag made from a bay leaf."],
 ["daria","kasia","river","The arch replies","The first violin note comes back twice under the bridge. The second time you are ready with a harmony."],
 ["daria","leon","tram","Two timetables","For three minutes each evening the tram and ferry pause at the same spot. Today both crews wave."],
 ["daria","maja","florist","A floating garden","A wooden planter fits neatly on the cabin roof. The mint will have a fine view of both banks."],
 ["daria","witek","market","The river on vinyl","A record labelled Summer in Warsaw opens with the unmistakable double cough of a very old ferry motor."],
 ["daria","pola","river","The southern bank","You switch off the cabin light. For an instant the stars above and below the boat are equally bright."],
 ["daria","anka","park","Dry dock","A scraped plank from the pier finds a second life as a skating ramp. The christening involves lemonade."],
 ["daria","felek","bistro","The ferry special","A plate of little dumplings arrives in a sea of beetroot soup. One keeps sailing away from the spoon."],
 ["daria","roza","river","A shifting floor","A passing boat rocks the deck in the middle of a turn. You finish the step holding each other a little tighter."],
 ["daria","nika","river","Soundings","A microphone lowered over the side catches a rhythm beneath the hull. Back on deck you tap it out on the rail."],
 ["jagna","alex","park","A picture of rain","You tuck a scented strip behind a photograph of the greenhouse. Even with your eyes shut you know exactly where you are."],
 ["jagna","ola","cafe","A blind tasting","With your eyes closed you both pick out orange peel and cocoa. Only one of the cups contains coffee."],
 ["jagna","bruno","bakery","Warm crust","The kitchen smells of toasted grain and honey. A dab of the new perfume draws a hopeful queue outside the studio."],
 ["jagna","kasia","hall","Top notes","Each vial gets a phrase on the violin. The last has a soft, lingering note you can still hear on the tram home."],
 ["jagna","leon","tram","The lilac stop","The announcement cuts out but a breeze through the open window tells you the lilac hedge is just outside."],
 ["jagna","maja","florist","After the market","You gather the bruised petals left on the counter. By morning their scent has filled a tiny bottle."],
 ["jagna","witek","market","The inside sleeve","An old record smells of cedar and tobacco. Inside is a pressed violet where the lyric sheet should be."],
 ["jagna","pola","park","Night jasmine","The first star is late. Before it appears you can smell the white flowers opening along the path."],
 ["jagna","anka","park","Mint on wheels","A sprig of mint tied to a skate leaves a trail in the warm air. You can follow it with your eyes closed."],
 ["jagna","felek","bistro","One secret ingredient","You recognise the marjoram immediately. The elusive citrus note turns out to be on the hands serving the soup."],
 ["jagna","roza","hall","A turn of jasmine","A jasmine blossom comes loose during a spin. The next time you turn it is tucked behind a different ear."],
 ["jagna","nika","street","A sample of summer","You trade a bottle for a pair of headphones. The scent and the sound are from the very same thunderstorm."],
 ["jagna","daria","river","A scent for each bank","One wrist smells of willow and wet sand, the other of coffee and sun-warmed stone. Halfway across you bring them together."],
 ['witek','alex','market','A sleeve in silver','A reflection in a shop window puts both of you on the cover of an old jazz record.'],
 ['witek','ola','cafe','Coffee at 45 rpm','The espresso machine hisses precisely on the offbeat of a bossa nova. A regular begins to sway.'],
 ['witek','bruno','bakery','Side B, still warm','A stack of round rye loaves cools beside the turntable. Each has a different tune scored in its crust.'],
 ['witek','kasia','hall','One missing bar','The scratched record skips a beat. A live piano fills the gap from across the room.'],
 ['witek','maja','florist','Pressed in vinyl','Inside an old record sleeve lies a pressed violet and a tiny invitation to a garden dance.'],
 ['witek','leon','tram','The fourth bell','On the fourth tram bell the carriage begins to sound like a chorus. Two tickets become sheet music.'],
 ['pola','alex','river','A slow shutter','A long exposure paints one star as a silver line over the ferry. The two figures on the bank are perfectly still.'],
 ['pola','ola','cafe','The Milky Way','A spoonful of steamed milk turns the surface of an espresso into a spiral galaxy.'],
 ['pola','bruno','bakery','A dozen moons','Twelve rolls are lined up from the thinnest crescent to a golden full moon. One has a bite missing.'],
 ['pola','kasia','hall','The sound of Saturn','A high note rings out in the dark hall. A circle of light moves slowly over the empty seats.'],
 ['pola','maja','park','A flower after dark','At the first hint of starlight a closed bud opens. The garden clock is five minutes slow.'],
 ['pola','leon','library','An atlas in rhyme','An old star atlas has a poem in the margin. The last line leads to a tiny pencilled bear.'],
 ['anka','alex','park','Motion blur','A flash catches a pair of skates in midair. Only the trailing scarf betrays the speed.'],
 ['anka','ola','street','No spills','The challenge is to carry a paper cup across the square on wheels. The lid is still dry at the finish.'],
 ['anka','bruno','bakery','The bread relay','The first breakfast delivery on wheels is ahead of schedule. Warm rolls peek out of a basket.'],
 ['anka','kasia','hall','Eight wheels in time','The floor is freshly polished. A piano scale sends a pair of skates gliding the length of the room.'],
 ['anka','maja','florist','A trail of petals','A ribbon comes loose on the flower delivery cart. A trail of petals leads all the way to the door.'],
 ['anka','leon','tram','Faster than a tram','The tram and the skater reach the stop together. The driver declares a tie in four rhyming lines.'],
 ['felek','alex','bistro','Before the first bite','A beautiful plate of pierogi poses for the camera. Steam fogs the lens just as the shutter clicks.'],
 ['felek','ola','cafe','A little cinnamon','A new dessert needs a coffee to match. The counter fills with tiny cups and smaller spoons.'],
 ['felek','bruno','bakery','A very big dumpling','A bread oven makes room for one enormous baked pieróg. The queue stretches round the block.'],
 ['felek','kasia','hall','The kitchen orchestra','A saucepan lid, two wooden spoons and a piano get a standing ovation at the charity supper.'],
 ['felek','maja','market','A bouquet for soup','Between the flower stalls a bunch of dill tied with pink ribbon smells exactly like Sunday lunch.'],
 ['felek','leon','bistro','The rhyming menu','Someone has written the specials in verse. The whole table orders in rhyme.'],
 ['witek','pola','market','The orbit of a record','A silver dot on a spinning label casts a little moving planet on the wall of the stall.'],
 ['witek','anka','hall','Skating in three','A classroom waltz becomes a slow circle on wheels. The needle reaches the centre just as you do.'],
 ['witek','felek','bistro','A song for the kitchen','The last order of the evening comes with a request for a song. There is only one record in the kitchen.'],
 ['pola','anka','park','The Great Skate','Seven chalk stars mark a course on the path. Seen from the hill, the turns trace the Big Dipper.'],
 ['pola','felek','bistro','A constellation of flour','A floury paw leaves a star cluster on a dark apron. The cook refuses to brush it away.'],
 ['anka','felek','street','Lunch on wheels','A kitchen timer rings in a backpack at the exact moment the skates stop outside the last delivery address.']
];
for(const [a,b,place,title,frame] of NEW_OUTINGS){
  const [,question,,left,right]=LOCAL_DATES[place];
  const branch=([index,action])=>answer(DATE_REPLIES[index],index===6||index===7?NOTES.time:EXTRA.lines[1],action);
  pair(a,b,place,title,frame,EXTRA.lines[14],question,'Listen for a suggestion. Which reply fits your plans?',branch(left),branch(right));
}

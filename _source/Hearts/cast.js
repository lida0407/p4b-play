const CAST = {
  alex: {
    name: 'Alex', animal: 'Fox', age: 25, gender: 'he', job: 'Photographer', voice: 'M1', speed: .90,
    color: '#f5b169', traits: ['Curious', 'Warm', 'Impulsive'],
    bio: 'A new arrival in Warsaw with a secondhand camera. He takes the long way home in case the light gets good.',
    wish: 'You found an unfinished roll of film in your camera. There’s one frame left. What would make this city feel like home?',
    gift: 'film', coats: ['Duffle coat', 'Cable knit', 'Navy blazer'],
    bond: 'He slips an extra print into your coat pocket.',
    secret: 'His dad took a picture on every moving day. Alex was always the one behind the camera.',
    keepsake: 'A strip of negatives', role: 'You set the self-timer and run into the picture for once.',
  },
  ola: {
    name: 'Ola', animal: 'Tabby cat', age: 24, gender: 'she', job: 'Barista', voice: 'F5', speed: .92,
    color: '#ef9695', traits: ['Witty', 'Generous', 'Restless'],
    bio: 'She remembers every regular’s order at the station café. Between trains, she sketches places she’d like to go.',
    wish: 'Your train ticket to Gdańsk has spent a year in a sugar tin. Before you leave, you want a reason to come back.',
    gift: 'map', coats: ['Wool coat', 'Café apron', 'Rose dress'],
    bond: 'She traces a little route on the back of your receipt.',
    secret: 'She once got as far as the train door before deciding the café needed her more than the sea did.',
    keepsake: 'A ticket with a coffee stain', role: 'You pin your departure time over the espresso machine. This time the café can wait.',
  },
  bruno: {
    name: 'Bruno', animal: 'Bear', age: 29, gender: 'he', job: 'Baker', voice: 'M2', speed: .92,
    color: '#deb17c', traits: ['Patient', 'Loyal', 'Shy'],
    bio: 'A night baker with flour on his sleeves. He leaves a warm roll on the windowsill for whoever gets up first.',
    wish: 'You inherited your gran’s bakehouse and a recipe with a missing line. You know who might still remember it.',
    gift: 'honey', coats: ['Shearling coat', 'Baker’s apron', 'Tweed suit'],
    bond: 'He tells you the name of the beekeeper who taught him to bake.',
    secret: 'He and his little sister used to bake with Gran. They haven’t shared a kitchen since the funeral.',
    keepsake: 'A recipe in two hands', role: 'You lay out two aprons for tomorrow and send your sister a picture.',
  },
  kasia: {
    name: 'Kasia', animal: 'Rabbit', age: 26, gender: 'she', job: 'Violinist', voice: 'F4', speed: .90,
    color: '#c4a8f4', traits: ['Playful', 'Ambitious', 'Sensitive'],
    bio: 'A classically trained violinist who busks under the arches. She can turn the squeak of a tram into a waltz.',
    wish: 'Your first solo in two years is coming up. You’ve written a waltz, but you need someone you trust to hear it first.',
    gift: 'record', coats: ['Lilac coat', 'Soft knit', 'Concert dress'],
    bond: 'She points out a scratch just before the last chorus. She knows this record by heart.',
    secret: 'She froze at a conservatory audition. Out in the street, she can choose when to start again.',
    keepsake: 'Eight bars of a waltz', role: 'You play your own waltz in front of a crowd. Nobody notices the single missed note.',
  },
  leon: {
    name: 'Leon', animal: 'Tuxedo cat', age: 28, gender: 'he', job: 'Tram driver', voice: 'M4', speed: .92,
    color: '#90b4d7', traits: ['Observant', 'Dry', 'Romantic'],
    bio: 'He drives the last tram across the river and writes poems on old tickets. So far, none of them have a signature.',
    wish: 'A poem you wrote has turned up on a tram window. You’d like to know who copied it out so carefully.',
    gift: 'ink', coats: ['Peacoat', 'Uniform', 'Black blazer'],
    bond: 'His first line in fresh ink is about the way you wrap presents.',
    secret: 'He wrote one line every night during his mum’s long hospital stay. She kept every ticket.',
    keepsake: 'A signed tram ticket', role: 'You leave a signed poem under a windscreen wiper for the first driver on duty.',
  },
  maja: {
    name: 'Maja', animal: 'Deer', age: 27, gender: 'she', job: 'Florist', voice: 'F1', speed: .93,
    color: '#9dc5a5', traits: ['Kind', 'Inventive', 'Stubborn'],
    bio: 'A florist who grows herbs on every windowsill in her building. She sends very specific messages in bouquets.',
    wish: 'The old courtyard garden has gone wild. Your neighbours have given you a key and one year to bring it back.',
    gift: 'seeds', coats: ['Forest coat', 'Garden apron', 'Emerald dress'],
    bond: 'She labels the packet with today’s date and both your initials.',
    secret: 'The first thing she did when she moved to Warsaw was plant a cutting from her mother’s garden. It never took.',
    keepsake: 'A pressed snowdrop', role: 'You give out copies of the courtyard key. By spring you’ll have a dozen gardeners.',
  }
};
const IDS = Object.keys(CAST);
const PLACES = {
  street: ['Old Town','Stare Miasto','warsaw'], cafe:['Station café','Kawiarnia','cafe'],
  park:['Łazienki Park','Łazienki Królewskie','park'], tram:['Tram stop','Przystanek','tram'],
  market:['Street market','Jarmark','market'], river:['Vistula riverbank','Nad Wisłą','river'],
  hall:['Winter garden','Ogród zimowy','hall']
};

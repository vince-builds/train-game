// Every phrase the game reads aloud, in pieces that can each be one recording.
// Run: node phrases.js   It writes phrases.json and PHRASES.md beside itself.
// Recordings go in michael (the computer voice) or vince (used first), named after their id, such as you-did-it.mp3. Then run build.ps1.
const fs=require('fs'),path=require('path');
const ZOO=['Cow','Pig','Sheep','Crab','Seal','Duck','Camel','Lizard','Desert fox','Penguin','Polar bear','Reindeer','Cat','Owl','Mouse','Alien','Robot','Space dog','Monkey','Tiger','Parrot','T. rex','Triceratops','Baby dino','Gingerbread','Gummy bear','Unicorn','Octopus','Fish','Turtle','Raccoon','Pigeon','Puppy'],
 low=n=>n==='T. rex'?n:n.toLowerCase(),LETTERS=[...'ABCDEFG'],PALS=['Alligator','Bear','Cat','Dog','Elephant','Fox','Giraffe'],
 MAPS=['Meadow','Seaside','Desert','Snow','Night town','Moon','Jungle','Dino valley','Candy land','Under the sea','Big city'],
 READY=['Figure eight','Snowy mountain','Big city','River bridges','Candy loops','Giant train','Crash party','Fun fair','Dino safari'],
 PLACES=['station','house','shop','tower','barn','windmill','lighthouse','castle','fountain','big wheel','circus','balloon','rocket','space dome','snowman','pond','volcano'],
 GUESTS=PLACES.filter(p=>!['house','shop','barn','pond','volcano'].includes(p)),WISHES=['castle','windmill','barn','shop','house','circus','big wheel'],
 CARGO=['Coal','Logs','Presents','Ducks','Sweets','Gold','Pumpkins','Teddies'],cargo=CARGO.map(c=>c.toLowerCase()),upTo=(a,b,s=1)=>Array.from({length:(b-a)/s+1},(_,i)=>a+i*s);
// The same rule as in addons/45-narrator.js.
const id=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const G=[],add=(where,big,template,values)=>G.push({where,big,template,texts:values?values.map(v=>template.replace(/\{[^}]+\}/,v)):[template]});
// ---- Big moments
add('A map or game is finished',1,'You did it!');
add('Finished with no mistakes',1,'Every train went straight home.');
add('Finished with some mistakes',1,'All {number} trains are home.',[5,6,8,10,12]);
add('Finished with one mistake',1,'One needed another try.');
add('Finished with more mistakes',1,'{number} needed another try.',upTo(2,10));
add('A train gets home, or a prize',1,'Hooray!');
add('A new sticker, anywhere in the game',1,'New sticker: {animal}!',ZOO);
add('Drive the train: every hundred points',1,'{number} points!',upTo(100,1000,100));
add('Garage: every repair is done',1,'All fixed!');add('Garage: every repair is done',1,'What a great mechanic!');
for(const t of['The cat is safe!','Back on the track!','The fire is out!','The track is clear!','The puppy is safe!','The boat can sail again!'])add('Rescue done',1,t);
add('Rescue done, or a five-car train',1,'You won 2 gears!');add('A delivery, or a freight train done',1,'You won a gear!');
add('Railway jobs: an animal is delivered',1,'{animal} is there!',ZOO);
add('Railway jobs: a load is delivered. First half',1,'The {place} has its',PLACES);add('Railway jobs: a load is delivered. Second half',1,'{cargo}!',cargo);
add('Railway jobs: Ray builds what was asked for',1,'What a lovely {place}!',WISHES);
add('Build a track: one of Ray\'s toys is put down',1,'What a lovely {toy}!',['roundhouse','turntable','snowy mountain','crane','rainbow','helicopter pad','log pile','dump truck','helicopter','black bridge']);
add('Build a track: one of Ray\'s railways opens',1,'This is {railway}!',["Ray's big railway","Ray's floor railway","Ray's train table","Ray's black oval"]);add('Build a track: one of Ray\'s railways opens for the first time',1,'You built this one for real!');
add('Freight yard: the train is finished',1,'Great job!');add('Freight yard: the cars are in order',1,'Just like the picture!');
add('Tapping Ray in the player list. Optional: only for a player called Ray',1,'Hello, Ray!');
// ---- Maps
const m='Maps';add(m,0,'Tap the arrows to match the colours');add(m,0,'Tap a train to hear its horn!');add(m,0,'{animal} is home!',ZOO);add(m,0,'Oops!');add(m,0,'Try that one again');add(m,0,'The bridge is down!');add(m,0,'Tap the bridge to let the train cross!');
add('Maps and Drive the train',0,'{animal} on the track!',ZOO);add(m,0,'Tap the train to whistle.');add(m,0,'Look, a rainbow!');add('Day and night button',0,'{time}',['Day','Sunset','Night']);
add('Pause, and after the game is updated. First part',0,'Paused');add('Pause. Second part',0,'The trains are waiting for you.');add('After the game is updated. Second part',0,'The game was updated.');add('After the game is updated',0,'Your trains are kept.');
// ---- Letters, counting, two players
add('Letters',0,'Match each letter to its animal');add('Letters',0,'{letter}.',LETTERS);add('Letters',0,'Who starts with {letter}?',LETTERS);add('Letters',0,'{A is for Alligator}!',LETTERS.map((l,i)=>`${l} is for ${PALS[i]}`));
add('Counting',0,'Count the apples, then find that number');add('Counting',0,'How many apples?');add('Counting',0,'{number}!',upTo(1,7).map(n=>`${n} ${n>1?'apples':'apple'}`));
add('Two players',0,'One plays pink, one plays blue.');add('Two players',0,'Share the white arrow!');
// ---- Drive the train
const d='Drive the train';for(const t of['Rocks on the track!','Trees on the track!','Tap them!','The bridge is broken!','Tap to mend it!','Blow the whistle!','Which way?','Pick a track!','Wheee!','A station!','Press Stop.','We went past!','Another stop is coming.'])add(d,0,t);
add('Drive the train, Rescue train and Freight yard',0,'Press Go!');add(d,0,'Bye bye, {animal}!',ZOO);add(d,0,'{animal} is getting on.',ZOO);add(d,0,'{animal} is on board.',ZOO);add(d,0,'Welcome to {map}!',MAPS);
// ---- Workshop and garage
const w='Garage';for(const t of['Tap the bolts to take the wheel off!','Which wheel is the right size?','Now tap the bolts to put it on!','Steam is leaking!','Tap the holes to patch them!','So muddy!','Rub the mud away!','The wheels squeak!','Give each one some oil!','The lamp is broken!','Tap it to take it out!','Which lamp fits the hole?','The engine is thirsty!','Pump, pump, pump!','Bang out the bumps with the hammer!','Loose bolts!','Tap them until they are tight!','Too big!','Too small!','Try another one.','That one doesn’t fit.','Try another!','Fix more things to win gears!','Faster engine!','Zoom along!','Star magnet!','Pulls prizes in!','Super springs!','Softer bumps!'])add(w,0,t);
add('Workshop: a locked part',0,'Win {number} to get this one!',upTo(1,51).map(n=>`${n} more ${n>1?'stars':'star'}`));
// ---- Sticker book
add('Sticker book',0,'{animal}',ZOO);add('Sticker book: one not found yet',0,'Look for this one in {map}',MAPS);
// ---- Build a track
const b='Build a track';for(const t of['Draw a railway with your finger!','Just for playing, because all six of your places are full.','Boom!','Tap a train to put it back!','Tap the train to put it back!','Now tap the track!','A bridge needs space all round.','Try further in!','Something is in the way.','Rub it out first!','A tunnel goes on a plain piece of track!','Put the tunnel on a track!','Tap a train to add a car!','Put a train on the track first!','Wow, 60 cars!','That train is full!','Put the train on a track!','Six trains is the most!','All clear!','Draw a new railway.','Drag to move around!','Take this railway away?'])add(b,0,t);
add('Build a track: the place button',0,'{map}',MAPS);add('Build a track: a ready-made railway',0,'{name}!',READY);add('Build a track: a ready-made railway',0,'It is railway {number} now.',upTo(1,6));
// ---- Railway jobs
const j='Railway jobs';add(j+'. First half',0,'Take the {animal}',ZOO.map(low));add(j+'. First half',0,'Take the {cargo}',cargo);add(j+'. Second half',0,'to the {place}!',PLACES);add(j,0,'{animal} is waiting for a train!',ZOO);add(j+'. First half',0,'{animal} is waiting',ZOO);add(j+'. Second half',0,'at the {place}!',GUESTS);
add(j,0,'The {cargo} waiting for a train!',cargo.map(c=>c+(/s$/.test(c)?' are':' is')));add(j,0,'Now to the {place}!',PLACES);add(j,0,'Build a {place} next to the track!',WISHES);
for(const t of['Tap the grass.','All aboard!','Oh!','Still waiting for a train.','Tap a train to put it back on the track!','Put a train on the track!','Press Go to start the trains!','I will turn the arrows to help!'])add(j,0,t);
// ---- Rescue train
const r='Rescue train';for(const t of['A cat is stuck in a tree!','A train came off the track!','The bonfire is too big!','Trees fell on the track!','A puppy is stuck on the roof!','A boat is stuck on the sand!','Which one can help?','The crane lifts heavy things.','The fire engine has a ladder and water.','Try the other one!','They need our help!','A sheep is on the track!','Ring the bell!','Thank you, sheep!','Tap the ladder to make it longer!','Tap to use the crane!','Tap the flames to spray water!','Tap a tree to lift it away!'])add(r,0,t);
// ---- Freight yard
const f='Freight yard';for(const t of['Load the cars!','Tap something on the dock.','First tap something on the dock!','Look at the sign!','Look at the picture.','All loaded!','Now hook them up like the picture.','What goes next?','Now the next one!'])add(f,0,t);
add(f,0,'{cargo}',CARGO);add(f,0,'This car is for {cargo}.',cargo);add(f,0,'Next is {cargo}!',cargo);add(f,0,'Now tap the car for {cargo}!',cargo);
// ---- The new screens
add('Start page: Play',0,'Let\'s play trains!');add('Main menu, coming from the start page',0,'What shall we play?');add('Main menu: Train maps',0,'Where shall we go?');add('Main menu: More games',0,'More games!');add('Main menu: Train maps. Not used yet',0,'Train maps!');add('Train maps: choosing a place',0,'{map}!',MAPS);add('Train maps: Surprise me',0,'Surprise!');
// ---- Settings
add('Settings: a new player',0,'Type a name and pick an animal!');add('Settings: reading aloud turned on',0,'Hello!');add('Settings: reading aloud turned on',0,'I will read the words.');
// Said with the device's voice, because somebody types the name.
const TYPED=[['Maps: a train with a name sets off','Here comes {train name}!'],['Workshop: naming a train','Hello, {train name}!'],['Settings: choosing a player','Hello, {player name}!'],['Settings: For grown-ups','{player name}\'s stars are reset.'],['Settings: For grown-ups','{player name} is removed.'],['Settings: For grown-ups','{player name} is back as before.']];
// How the pieces make whole phrases, to count what can be heard.
const WHOLE=[ZOO.length*PLACES.length,cargo.length*PLACES.length,ZOO.length*GUESTS.length,PLACES.length*cargo.length];
const seen=new Map;for(const g of G)for(const t of g.texts){const k=id(t),o=seen.get(k);if(o){if(!o.where.includes(g.where))o.where.push(g.where);o.big=o.big||!!g.big;if(o.text!==t&&!o.also.includes(t))o.also.push(t)}else seen.set(k,{id:k,text:t,where:[g.where],big:!!g.big,also:[]})}
const all=[...seen.values()],halves=G.filter(g=>/half/.test(g.where)),sum=(a,h)=>a.reduce((s,g)=>s+h(g),0);
fs.writeFileSync(path.join(__dirname,'phrases.json'),JSON.stringify({pieces:all,typed:TYPED.map(([where,template])=>({where,template}))},null,1));
let md=`# Every phrase the game reads aloud\n\nThe game says a phrase as one or more recordings in a row, split at the end of each sentence. ${all.length} recordings cover everything except typed names. ${all.filter(a=>a.big).length} of them are for big moments.\n\nA recording is named after its id, such as \`you-did-it.mp3\`. An id is the text in small letters, with hyphens for spaces and no punctuation.\nIf any part of a phrase has no recording, the device's voice says the whole phrase.\n`;
for(const big of[1,0]){md+=`\n## ${big?'Big moments':'Everything else'}\n\n| Where | Words | Values | Recordings |\n|---|---|---|---|\n`;for(const g of G.filter(g=>g.big===big))md+=`| ${g.where} | ${g.template} | ${g.texts.length>1?g.texts.map(t=>{const[a,b]=g.template.split(/\{[^}]+\}/);return t.slice(a.length,t.length-b.length)}).join(', '):''} | ${g.texts.length} |\n`}
md+=`\n## Always the device's voice, because the name is typed\n\n| Where | Words |\n|---|---|\n${TYPED.map(t=>`| ${t[0]} | ${t[1]} |`).join('\n')}\n`;
fs.writeFileSync(path.join(__dirname,'PHRASES.md'),md);
console.log(all.length,'recordings,',all.filter(a=>a.big).length,'big,',all.length-all.filter(a=>a.big).length,'others; joined halves make',WHOLE.reduce((a,b)=>a+b),'sentences from',sum(halves,g=>g.texts.length),'; without splicing:',all.length-sum(halves,g=>g.texts.length)+WHOLE.reduce((a,b)=>a+b),'; words',all.reduce((s,a)=>s+a.text.split(' ').length,0),'big words',all.filter(a=>a.big).reduce((s,a)=>s+a.text.split(' ').length,0));
console.log('same id, different punctuation:',all.filter(a=>a.also.length).map(a=>[a.text,...a.also].join(' = ')).join(' | '));

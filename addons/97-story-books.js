/* Story books: the first page of the Sticker book is a shelf of six short stories to read, or to have read aloud, and every page
   has a picture to stick stickers on. The stickers are the ones that were won (animals, games, trophies), the player's own seven
   trains, and a few things everybody has. Sticking one never uses it up: nothing that was won is changed or counted here.
   What is stuck where is kept in each player's save as `tales`, and goes along with the code for another device.
   The words are between the two STORIES lines, one story on a line: voice/phrases.js reads them from here for the recordings.
   In each story: id, title, then a page a time: the sentences, and last what to stick on the picture.
   To remove for good: delete this file, take the `tales` bits out of index.html and 40-carry.js, then build. */
{
 const STORIES=/*STORIES*/[
  ["sleep","The Train Who Could Not Sleep",[
   ["It was bedtime in the train shed.","All the trains were asleep.","All but one!","Who else is awake? Stick them on!"],
   ["The little train tried to count sheep.","One sheep. Two sheep. Three sheep.","But the sheep were much too silly.","What else can the train count?"],
   ["So the little train went for a slow, quiet ride.","Chuff, chuff, chuff.","\"Too-whoo,\" said the owl. \"It is very late!\"","Who is sitting by the track?"],
   ["The windmill was sleepy.","The barn was sleepy.","Even the flowers were sleepy. Shhh!","Put some sleepy friends by the barn."],
   ["Then the train saw a tiny mouse.","\"I can't sleep,\" said the mouse.","\"Me too,\" said the train. \"Hop on!\"","Who else wants a ride?"],
   ["The little train took the mouse home.","Now they were both very, very sleepy.","Good night, mouse. Good night, little train.","Say good night with your best stickers."]]],
  ["sheep","Too Many Sheep",[
   ["A sheep sat down on the track.","\"Toot toot!\" said the little train.","\"Baa,\" said the sheep.","Who can help move the sheep?"],
   ["Along came another sheep.","And another. And another!","Now there were ten sheep on the track.","Who else is in the way?"],
   ["The little train had a good idea.","\"Who wants a ride?\"","All ten sheep jumped on.","Who else is going for a ride?"],
   ["They went up the hill.","They went down the hill.","They went baa, baa, baa all the way.","What do they see on the hill?"],
   ["At the farm, the cow counted the sheep.","Seven. Eight. Nine.","One sheep was missing!","Stick on some friends to help look."],
   ["Where was the last sheep?","It was driving the train!","\"Baa baa!\" said the sheep. That means toot toot.","Make a big crowd to wave at the sheep."]]],
  ["dino","The Dinosaur's Birthday",[
   ["It was a big day in Dino Valley.","The baby dinosaur had a birthday.","It was one hundred years old!","Who is coming to the party?"],
   ["The little train had to bring the cake.","It was the biggest cake in the world.","It went wobble, wobble, wobble.","Put something yummy on the cake."],
   ["Uh-oh! Here came a bumpy bridge.","Bump! Bump! Bump!","The cake did not fall.","Who is waving from below?"],
   ["Uh-oh! Here came a rumbly volcano.","Rumble! Rumble! Rumble!","The cake still did not fall.","Who is watching the volcano?"],
   ["\"Surprise!\" shouted all the dinosaurs.","The baby dinosaur opened its mouth.","Gulp! The whole cake was gone.","Stick on some party guests."],
   ["\"Yum,\" said the baby dinosaur.","\"More cake, please!\"","So the little train went to get another one.","Fill the sky with party things."]]],
  ["snow","Snow on the Line",[
   ["It snowed all night long.","In the morning, the whole world was white.","The little train said, \"Brrr!\"","Who likes the snow?"],
   ["A big pile of snow was on the track.","The little train pushed and pushed.","The snow did not move.","Who is stuck behind the snow?"],
   ["\"I can help,\" said the penguin.","The penguin had a spoon.","It was a very small spoon.","Who else can dig?"],
   ["\"I can help too,\" said the polar bear.","The polar bear sat down on the snow.","Flump! Now the snow was flat.","Stick on some friends to cheer."],
   ["The track was clear!","\"Thank you!\" said the little train.","Off it went, over the flat white snow.","Who is riding along?"],
   ["They used the snow to make a snowman.","Then they all had hot chocolate.","The snowman had some too. Oops!","Give the snowman some friends."]]],
  ["sea","The Train Under the Sea",[
   ["The little train came to the sea.","But the track did not stop.","It went down, down, down. Splash!","Who is playing on the beach?"],
   ["A fish swam up to the train.","\"Hello, fish,\" said the train.","\"Blub,\" said the fish.","Who else lives in the sea?"],
   ["The little train saw a treasure chest.","It was old, and it was shut.","What could be inside?","Who wants to look inside?"],
   ["An octopus had eight strong arms.","It pulled with one. It pulled with two.","It pulled with all eight. Pop!","Who is helping the octopus?"],
   ["Was it gold? No.","Was it jewels? No.","The chest was full of socks!","What else was in the chest?"],
   ["\"My socks!\" said the octopus.","It put on all eight of them.","Now its toes were nice and warm.","Who wants socks too?"]]],
  ["mixup","The Great Big Mix-Up",[
   ["It was delivery day.","The little train had a box for everyone.","Off it went, as fast as it could go.","What is in the boxes? Stick it on!"],
   ["The king wanted a new hat.","He opened his box.","It was a fish!","Who lives in the castle?"],
   ["The lighthouse wanted a new light.","Out came a giant lollipop.","It did not shine at all.","What can you see by the sea?"],
   ["The farm wanted a new cow.","Out came a robot.","\"Moo,\" said the robot.","Who lives on the farm?"],
   ["\"Oh no!\" said the little train.","\"I mixed up all the boxes!\"","But nobody was cross. They were laughing.","Who is laughing?"],
   ["The king wore the fish as a hat.","The lighthouse ate the lollipop.","And the robot was a very good cow.","Stick on one more surprise!"]]]
 ]/*END*/;
 const LIMIT=24,NP=6,curl=t=>t.replace(/(^|\s)"/g,'$1“').replace(/"/g,'”').replace(/'/g,'’');

 /* ---- The pictures: 800 wide, 600 high, made from the same things as the maps. ---- */
 const at=(x,y,s,f=0)=>`<g transform="translate(${x} ${y})${f?'scale(-1 1)':''}">${s}</g>`,O=(n,x,y,z,c)=>at(x,y,ART[n](z,c)),A=(i,x,y,k=2,f=0)=>at(x,y,`<g transform="scale(${k})">${standing(i<0?PALS[-i]:ZOO[i])}</g>`,f),
  T=(x,y,k=1)=>at(x,y,`<g transform="scale(${k})">${plus.engine(mine)}</g>`),puff=(x,y,n=3)=>Array.from({length:n},(_,i)=>`<circle cx="${x-i*36}" cy="${y-i*24}" r="${13+i*7}" fill="#fff" opacity="${.9-i*.2}"/>`).join(''),
  st=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`,
  // A wagon from the side, 150 long, with things standing in it.
  W=(x,y,c,s='',k=1)=>at(x,y,`<g transform="scale(${k})">${s}<path d="M-72 -62H72L66 -26H-66Z" fill="${c}" ${st}/><path d="M-70 -50H70" stroke="#fff" stroke-width="4" opacity=".6"/><rect x="-78" y="-32" width="156" height="10" rx="3" fill="#2b2e33"/>${plus.wheels([-44,44],15)}</g>`),
  link=(x,y,l=34)=>`<path d="M${x} ${y-24}h${l}" stroke="#2b2e33" stroke-width="7"/>`,
  oak=(x,y,z)=>at(x,y,`<path d="M${-z*.16} 0V${-z}H${z*.16}V0Z" fill="#8a5a33"/><circle cy="${-z*1.5}" r="${z}" fill="#3c7d3c"/><circle cx="${-z*.3}" cy="${-z*1.8}" r="${z*.6}" fill="#58a04c"/>`),
  palm=(x,y,z)=>at(x,y,`<path d="M0 0Q${z*.3} ${-z} ${-z*.1} ${-z*2}" stroke="#a97142" stroke-width="${z*.24}" fill="none" stroke-linecap="round"/><g transform="translate(${-z*.1} ${-z*2})">${[-160,-125,-55,-20,10,170].map((r,i)=>`<path transform="rotate(${r})" d="M0 0Q${z*.7} ${-z*.5} ${z*1.4} ${z*.1}Q${z*.7} ${z*.1} 0 0Z" fill="${i%2?'#3f9a4b':'#2c7a3d'}"/>`).join('')}</g>`),
  sun=(x=690,y=90)=>at(x,y,`<circle r="62" fill="#ffe27a" opacity=".45"/><circle r="42" fill="#ffd23f"/>`),moon=(x=660,y=95)=>at(x,y,`<circle r="70" fill="#fff6c9" opacity=".14"/><circle r="44" fill="#fff3c4"/><circle cx="-12" cy="-10" r="8" fill="#eadfa6"/><circle cx="14" cy="12" r="6" fill="#eadfa6"/>`),
  zzz=(x,y,k=1)=>at(x,y,[[0,0,26],[22,-26,34],[50,-58,44]].map(([a,b,s])=>`<text x="${a*k}" y="${b*k}" style="font-size:${s*k}px" fill="#fff">z</text>`).join('')),
  flowers=(l,z=13)=>l.map(([x,y])=>O('flower',x,y,z)).join(''),row=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
  // A cake with n layers, its foot at the bottom.
  cake=(x,y,k=1,tilt=0)=>at(x,y,`<g transform="rotate(${tilt})scale(${k})">${[[64,0,'#ff9dc0'],[50,-44,'#fff0d6'],[36,-88,'#8fd3f4']].map(([w,b,c])=>`<rect x="${-w}" y="${b-44}" width="${w*2}" height="44" rx="6" fill="${c}" ${st}/><path d="M${-w+3} ${b-42}H${w-3}V${b-28}${row(4,i=>`q${-w/4+1} 14 ${-w/2+1.5} 0`)}Z" fill="#fff"/>`).join('')}${[-18,0,18].map((c,i)=>`<path d="M${c} -132V-156" stroke="${['#ff5c5c','#5fdc78','#ffb03f'][i]}" stroke-width="7"/><path d="M${c} -176Q${c+9} -162 ${c} -158Q${c-9} -162 ${c} -176Z" fill="#ffb02e"/>`).join('')}</g>`),
  parcel=(x,y,w,h,c,r='#ffd23f')=>at(x,y,`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${c}" ${st}/><path d="M0 ${-h}V0" stroke="${r}" stroke-width="10"/><path d="M0 ${-h}C-8 ${-h-22} -28 ${-h-16} -22 ${-h-5}Q-14 ${-h} 0 ${-h}C8 ${-h-22} 28 ${-h-16} 22 ${-h-5}Q14 ${-h} 0 ${-h}Z" fill="${r}" ${st}/>`),
  openbox=(x,y,c='#c98a4b')=>at(x,y,`<path d="M-52 -58L-82 -78L-64 -88L-44 -64ZM52 -58L82 -78L64 -88L44 -64Z" fill="#dba468" ${st}/><rect x="-52" y="-60" width="104" height="60" rx="3" fill="${c}" ${st}/><path d="M0 -58V0" stroke="#e8c691" stroke-width="14"/>`),
  crown=(x,y,k=1)=>at(x,y,`<path transform="scale(${k})" d="M-16 0L-19 -20L-8 -10L0 -26L8 -10L19 -20L16 0Z" fill="#ffd23f" ${st}/>`),
  sock=(x,y,c,r=0,k=1)=>at(x,y,`<g transform="rotate(${r})scale(${k})"><path d="M-9 -26H9V4L24 12Q30 24 16 26H-2Q-9 24 -9 14Z" fill="${c}" ${st}/><path d="M-9 -15H9M-9 -5H9" stroke="#fff" stroke-width="5"/></g>`),
  SOCK=['#ff5c5c','#ffb03f','#5fdc78','#5cb8ff','#c58bff','#ff86bd','#ffd23f','#4fc7b5'],bubbles=l=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="2.500" opacity=".8"/>`).join(''),
  water=(y,c='#37a9c9')=>`<path d="M0 ${y}${row(11,i=>`q20 ${i%2?14:-14} 40 0t40 0`)}V700H0Z" fill="${c}"/>`,
  balloons=l=>l.map(([x,y,c])=>`<path d="M${x} ${y+34}q-8 26 2 52" stroke="${INK}" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="27" ry="33" fill="${c}" ${st}/><ellipse cx="${x-9}" cy="${y-11}" rx="6" ry="9" fill="#fff" opacity=".7"/>`).join(''),
  // Sheep on top of each other's shoulders would fall off: in a wagon they stand side by side.
  flock=(n,c=0)=>row(n,i=>A(2,(i-(n-1)/2)*44+c,-82,1.35)),
  sea=(f='')=>`<rect width="800" height="600" fill="#1f7299"/><path d="M0 0H800V190Q600 130 400 190T0 170Z" fill="#3a9fc6" opacity=".55"/><path d="M120 0L40 420H200L210 0ZM430 0L400 400H560L520 0Z" fill="#fff" opacity=".07"/>${f}<path d="M0 470Q200 430 420 462T800 450V600H0Z" fill="#e8d49a"/>${O('weed',60,450,46)}${O('coral',735,440,44)}`,
  snow=(y=400)=>row(46,i=>`<circle cx="${i*i*53%797}" cy="${(i*i*i*7+i*173)%563}" r="${3+i%3*1.500}" fill="#fff" opacity=".9"/>`),heap=(x,y,w,h)=>`<path d="M${x-w} ${y}Q${x-w*.8} ${y-h*.7} ${x-w*.3} ${y-h*.85}T${x+w*.35} ${y-h*.9}Q${x+w*.9} ${y-h*.6} ${x+w} ${y}Z" fill="#fff" stroke="#bcd3e0" stroke-width="4"/>`,
  spoon=(x,y)=>at(x,y,`<g transform="rotate(28)"><path d="M0 0V-44" stroke="#aeb8c2" stroke-width="7" stroke-linecap="round"/><ellipse cy="12" rx="10" ry="15" fill="#cfd8de" ${st}/></g>`),cocoa=(x,y)=>at(x,y,`<path d="M14 -22q16 2 12 14t-15 6" fill="none" stroke="${INK}" stroke-width="5"/><path d="M-15 -28H15L12 2H-12Z" fill="#e8433c" ${st}/><ellipse cy="-28" rx="15" ry="5" fill="#6b3f1f" ${st}/><path d="M-5 -40q-5 -8 0 -14M6 -40q-5 -8 0 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`);
 const shed=(x,y)=>at(x,y,`<path d="M-270 0V-190Q-270 -230 -230 -240L0 -290L230 -240Q270 -230 270 -190V0Z" fill="#7a3f3a" ${st}/><path d="M-290 -196L0 -292L290 -196L282 -222L0 -322L-282 -222Z" fill="#3a2530" ${st}/>${[-178,0,178].map(d=>`<path d="M${d-74} 0V-130A74 62 0 0 1 ${d+74} -130V0Z" fill="#2a1d2c" ${st}/>`).join('')}`),
  peek=(x,y,c)=>at(x,y,`<g transform="scale(.9)"><circle cy="-62" r="42" fill="${c}" ${st}/><circle cy="-62" r="29" fill="#33373d"/><path d="M-16 -64q7 7 14 0M4 -64q7 7 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-46" y="-22" width="92" height="14" rx="4" fill="#d3203a" ${st}/>${plus.wheels([-28,28],12)}</g>`);
 const SCENE={
  sleep:[
   ()=>plus.vista(4,420)+moon()+shed(400,470)+plus.rail(500)+peek(222,500,'#1765bd')+zzz(180,385)+peek(578,500,'#7a3aa3')+zzz(560,385)+T(405,503,.62)+O('lamp',60,300,26),
   ()=>plus.vista(4,430)+moon(110,100)+`<path d="M360 430V350M440 430V350M520 430V350M340 372H540M340 402H540" stroke="#d8b184" stroke-width="12" stroke-linecap="round"/>`+A(2,300,390,2.5)+A(2,452,290,2.5)+A(2,640,388,2.5,1)+plus.rail(540)+T(150,543,.8),
   ()=>plus.vista(4,430)+moon()+oak(150,455,80)+`<path d="M150 340Q220 330 262 344" stroke="#8a5a33" stroke-width="13" stroke-linecap="round" fill="none"/>`+A(13,232,285,1.9)+plus.rail(520)+T(480,523,1.05)+puff(520,355,3)+O('tree',720,420,30),
   ()=>plus.vista(4,410)+moon(390,90)+O('windmill',170,330,82)+zzz(250,250)+O('barn',610,345,84)+zzz(660,225)+flowers([[90,500],[190,535],[300,490],[420,545],[520,500],[640,540],[730,495]],20),
   ()=>plus.vista(4,430)+moon()+plus.rail(510)+T(270,513,1.2)+A(14,540,452,1.7)+O('lamp',650,330,28)+`<path d="M650 510V335" stroke="#2b2e33" stroke-width="9"/>`+O('mushroom',730,480,26),
   ()=>plus.vista(4,420)+moon(130,100)+O('house',560,330,96,['#c98a6b','#7a2f3e'])+`<circle cx="560" cy="398" r="20" fill="#ffe9a8" ${st}/><g transform="translate(560 402)scale(1.050)">${face(ZOO[14])}</g>`+plus.rail(500)+T(200,503,1.05)+zzz(270,330,1.1)],
  sheep:[
   ()=>plus.vista(0,420)+sun()+plus.rail(510)+T(190,513,1.15)+A(2,520,448,2.3)+oak(700,430,46)+flowers([[90,570],[380,565],[640,572]]),
   ()=>plus.vista(0,400)+sun()+plus.rail(500)+T(110,503,.9)+[[330,350],[430,338],[530,346],[630,336],[725,350],[300,455],[405,462],[510,452],[615,464],[718,455]].map(([x,y],i)=>A(2,x,y,1.75,i%3===1)).join(''),
   ()=>plus.vista(0,420)+sun(90,90)+plus.rail(500)+W(95,503,'#e8433c',flock(3),1)+link(170,503)+W(275,503,'#5cb8ff',flock(4),1)+link(350,503)+W(455,503,'#ffb03f',flock(3),1)+link(528,503)+T(665,503,1)+flowers([[200,570],[480,566],[720,572]]),
   ()=>plus.vista(0,520)+sun(110,90)+`<path d="M-20 620V500Q180 480 330 360T640 250Q740 240 820 280V620Z" fill="#86bd5c"/><path d="M-20 520Q180 498 330 378T640 268Q740 258 820 298" fill="none" stroke="#d8c6a5" stroke-width="22"/><path d="M-20 515Q180 493 330 373T640 263Q740 253 820 293" fill="none" stroke="#6d757d" stroke-width="5"/>`+at(330,372,`<g transform="rotate(-38)">${W(0,0,'#e8433c',flock(3),.85)}</g>`)+at(460,300,`<g transform="rotate(-24)">${T(25,0,.85)}</g>`)+oak(690,265,30)+oak(120,590,46),
   ()=>plus.vista(0,420)+sun()+O('barn',170,330,92)+A(0,380,392,2.5)+plus.rail(520)+row(9,i=>A(2,70+i*84,482,1.5,i%2)),
   ()=>plus.vista(0,420)+sun(90,90)+plus.rail(510)+T(430,513,1.5)+at(342,366,`<g transform="scale(1.250)">${face(ZOO[2])}</g>`)+puff(520,290,4)+W(120,513,'#5cb8ff',flock(3),1)+link(200,513,90)+flowers([[300,574],[600,572]])],
  dino:[
   ()=>plus.vista(7,420)+sun()+O('volcano',150,350,70)+A(23,410,430,3.4)+crown(410,368,1.5)+balloons([[300,250,'#ff86bd'],[530,235,'#5cc8ff']])+O('fern',660,480,46)+O('egg',90,500,26)+O('bone',600,555,28),
   ()=>plus.vista(7,420)+sun()+plus.rail(510)+T(590,513,1.15)+link(430,513,60)+W(330,513,'#c58bff',cake(0,-60,1.25,-5),1.1)+O('fern',80,470,44)+O('rock',735,560,26,['#7d6b55','#a89478']),
   ()=>plus.vista(7,330)+sun(90,80)+`<path d="M0 330H130Q150 480 210 620H0ZM800 330H670Q650 480 590 620H800Z" fill="#8d6552"/><path d="M120 330Q400 430 680 330" fill="none" stroke="#6a4630" stroke-width="26"/><path d="M120 322Q400 422 680 322" fill="none" stroke="#d8b184" stroke-width="9"/>${row(13,i=>{const t=i/12,x=120+560*t,y=328+4*t*(1-t)*50;return`<path d="M${x} ${y-70}V${y+12}" stroke="#8a5a33" stroke-width="7"/>`})}<path d="M120 262Q400 362 680 262" fill="none" stroke="#8a5a33" stroke-width="6"/>`+W(330,372,'#c58bff',cake(0,-60,.95,9),.8)+link(385,370,40)+T(490,371,.75)+`<path d="M205 600H600" stroke="#5fae7a" stroke-width="40"/>`,
   ()=>plus.vista(7,420)+O('volcano',560,300,150)+[[500,110,16],[590,70,20],[660,120,14],[540,60,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff6a2a" ${st}/>`).join('')+plus.rail(520)+W(130,523,'#c58bff',cake(0,-60,1,-9),.95)+link(200,523,50)+T(345,523,.95)+O('fern',730,500,40),
   ()=>plus.vista(7,420)+balloons([[90,130,'#ff5c5c'],[240,90,'#ffd23f'],[560,90,'#5fdc78'],[710,130,'#c58bff']])+A(23,400,400,3.8)+`<ellipse cx="400" cy="424" rx="24" ry="19" fill="#7a1830" ${st}/><path d="M384 412q16 9 32 0" stroke="#fff" stroke-width="6" fill="none"/>`+A(21,170,410,2.7)+A(22,635,412,2.7,1)+[[330,560],[470,566],[420,545],[372,572]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#ff9dc0"/>`).join(''),
   ()=>plus.vista(7,430)+sun(80,90)+A(23,190,440,3)+plus.rail(540)+T(600,543,.95)+puff(640,390,3)+O('bone',390,500,28)+O('fern',60,530,40)],
  snow:[
   ()=>plus.vista(3,420)+O('house',170,350,70,['#c98a6b','#7a2f3e'])+`<path d="M86 352L170 272L254 352Q235 340 216 350T170 345T124 350T86 352Z" fill="#fff"/>`+plus.rail(510)+T(480,513,1.15)+`<path d="M360 378Q400 350 462 378ZM485 402q40 -22 82 0Z" fill="#fff"/>`+O('pine',710,400,56)+snow(),
   ()=>plus.vista(3,420)+O('pine',90,380,58)+plus.rail(510)+T(260,513,1.15)+heap(570,540,190,230)+snow(),
   ()=>plus.vista(3,420)+plus.rail(510)+heap(590,540,180,240)+T(110,513,1)+A(9,350,450,2.5)+spoon(396,430)+O('pine',730,390,50)+snow(),
   ()=>plus.vista(3,420)+plus.rail(510)+`<path d="M300 545Q330 505 420 508H640Q740 505 760 545Z" fill="#fff" stroke="#bcd3e0" stroke-width="4"/>`+A(10,530,420,3.9)+T(130,513,1.05)+[[350,470],[740,455],[330,430],[760,410]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#bcd3e0" stroke-width="3"/>`).join('')+O('pine',310,380,36),
   ()=>plus.vista(3,420)+sun()+plus.rail(510)+W(180,513,'#5cb8ff',A(9,-36,-90,1.7)+A(10,36,-90,1.7),1.1)+link(265,513,60)+T(430,513,1.2)+puff(480,320,4)+O('pine',640,400,52)+O('pine',735,420,44),
   ()=>plus.vista(3,420)+at(400,400,`<ellipse cy="120" rx="130" ry="20" fill="#cfe6f2"/><path d="M-82 118Q-92 10 -30 2H30Q92 14 82 118Z" fill="#fff" stroke="#bcd3e0" stroke-width="4"/><g transform="rotate(10)"><ellipse cx="6" cy="-42" rx="54" ry="47" fill="#fff" stroke="#bcd3e0" stroke-width="4"/><circle cx="-12" cy="-54" r="5.500" fill="#2a1520"/><circle cx="26" cy="-54" r="5.500" fill="#2a1520"/><path d="M6 -46L48 -34L6 -30Z" fill="#f2801b"/><path d="M-8 -16q16 12 32 0" stroke="#2a1520" stroke-width="4" fill="none" stroke-linecap="round"/></g><path d="M-44 6H48" stroke="#d3203a" stroke-width="18" stroke-linecap="round"/>`)+cocoa(508,470)+A(9,180,440,2.5)+cocoa(238,470)+A(10,640,440,2.6)+cocoa(706,480)+snow()],
  sea:[
   ()=>plus.vista(1,360)+sun()+`<path d="M420 372Q560 350 800 352V600H300Q400 500 420 372Z" fill="#37a9c9"/><path d="M420 372Q400 500 300 600" stroke="#fff" stroke-width="12" fill="none"/>`+`<path d="M-20 440H300Q430 448 600 560" fill="none" stroke="#d8c6a5" stroke-width="26"/><path d="M-20 434H300Q430 442 600 554" fill="none" stroke="#6d757d" stroke-width="6"/>`+T(190,436,1.05)+palm(70,410,62)+O('parasol',110,530,38)+O('boat',660,400,34)+O('shell',230,560,18),
   ()=>sea(bubbles([[620,120,16],[650,70,10],[90,160,12],[300,90,9]]))+plus.rail(520)+T(250,523,1.2)+A(28,590,290,3)+bubbles([[510,230,12],[490,190,8]]),
   ()=>sea(bubbles([[120,140,14],[700,120,11],[420,80,9]]))+O('chest',580,420,74)+plus.rail(530)+T(200,533,1.1)+O('shell',700,540,20)+O('weed',450,440,44),
   ()=>sea(bubbles([[180,100,14],[620,90,12]]))+O('chest',400,440,84)+`<g fill="none" stroke="#b57bea" stroke-width="17" stroke-linecap="round"><path d="M330 268Q230 330 318 392"/><path d="M350 285Q290 350 352 380"/><path d="M455 285Q510 350 448 380"/><path d="M470 268Q570 330 482 392"/></g>`+A(27,400,230,4)+bubbles([[250,350,12],[560,350,12],[280,300,8],[540,295,9]]),
   ()=>sea(bubbles([[90,120,12],[720,140,14]]))+row(8,i=>{const a=(i-3.5)*.36;return sock(400+Math.sin(a)*(i%2?250:170),370-Math.cos(a)*(i%2?270:190),SOCK[i],a*50,1.35)})+`<path d="M318 400L340 330H460L482 400Z" fill="#a9713c" ${st}/>`+O('chest',400,455,82),
   ()=>sea(bubbles([[90,120,12],[720,140,14],[640,80,9]]))+`<g fill="none" stroke="#b57bea" stroke-width="20" stroke-linecap="round">${row(8,i=>{const x=400+(i-3.5)*72;return`<path d="M${400+(i-3.5)*22} 330Q${x} 350 ${x} 420"/>`})}</g>`+row(8,i=>sock(400+(i-3.5)*72,440,SOCK[i],i<4?0:0,1.25))+at(400,250,`<g transform="scale(5)">${face(ZOO[27]).replace(/^(<path[^>]*>){4}/,'')}</g>`)],
  mixup:[
   ()=>plus.vista(10,420)+sun()+O('tower',90,300,62,['#c9826b','#8f4f42'])+O('tower',210,330,48,['#6f8fb5','#48658a'])+plus.rail(510)+W(130,513,'#5fdc78',parcel(-34,-58,54,62,'#ff86bd')+parcel(34,-58,56,48,'#5cb8ff'),1.1)+link(210,513)+W(320,513,'#ffb03f',parcel(-30,-58,60,54,'#c58bff')+parcel(36,-58,52,78,'#e8433c'),1.1)+link(400,513,40)+T(550,513,1.15)+puff(590,330,3),
   ()=>plus.vista(0,420)+sun(90,90)+O('castle',560,290,150)+A(-1,250,420,3)+crown(250,388,1.4)+openbox(410,535)+at(410,420,`<g transform="scale(2)">${face(ZOO[28])}</g>`),
   ()=>plus.vista(1,400)+water(430)+`<path d="M420 470Q470 380 620 384T800 420V520H430Z" fill="#a9b872"/>`+O('lighthouse',640,255,120)+openbox(510,500)+O('lolly',510,330,62)+O('boat',150,450,42),
   ()=>plus.vista(0,420)+sun()+O('barn',180,320,104)+openbox(480,540)+A(16,480,400,3.2)+`<path d="M600 520V450M680 520V450M760 520V450M580 468H790M580 498H790" stroke="#d8b184" stroke-width="12" stroke-linecap="round"/>`+flowers([[90,545],[330,560]]),
   ()=>plus.vista(0,420)+sun()+plus.rail(510)+T(400,513,1.4)+A(-1,130,420,2.3)+crown(130,394,1.1)+A(16,670,425,2.3)+flowers([[250,572],[560,574]]),
   ()=>plus.vista(0,420)+sun(400,80)+A(-1,150,420,2.8)+at(150,350,`<g transform="scale(1.700)">${face(ZOO[28])}</g>`)+O('lighthouse',405,330,92)+at(452,258,`<path d="M0 0L34 22" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle r="26" fill="#ff86bd" ${st}/><path d="M-26 -8A16 16 0 0 1 -4 -25L-2 -4Z" fill="#8fd3f4"/>`)+A(16,650,420,2.8)+[[618,372],[682,372]].map(([x,y],i)=>`<path d="M${x} ${y}q${i?22:-22} -4 ${i?16:-16} -26q${i?-4:4} 14 ${i?-20:20} 14Z" fill="#fff3d0" ${st}/>`).join('')+flowers([[270,540],[520,560],[740,548]])]};
 const scene=(id,i)=>{let s='';try{s=SCENE[id][i]()}catch(e){console.error('story',id,i,e);s=plus.vista(0,420)}return`<svg class="sc8" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`};

 /* ---- The stickers. Each is a picture with a white edge, drawn once and then kept by the browser. ---- */
 const THINGS=[['Star',()=>`<path d="${starPath(26)}" fill="#ffd23f" ${st}/>`,'-32 -32 64 64',80],['Heart',()=>`<path transform="scale(2.400)" d="${heartPath}" fill="#ff5c7a" stroke="${INK}" stroke-width="1.500"/>`,'-34 -30 68 60',80],
  ['Sun',()=>turn(10,()=>`<path d="M-5 -19L0 -30L5 -19Z" fill="#ffb02e"/>`)+`<circle r="18" fill="#ffd23f" ${st}/><path d="M-7 3q7 7 14 0M-6 -4v.1M6 -4v.1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,'-34 -34 68 68',110],
  ['Flower',()=>ART.bloom(24),'-32 -32 64 64',70],['Balloon',()=>`<path d="M0 12q-6 14 1 28" stroke="${INK}" stroke-width="2" fill="none"/><ellipse cy="-12" rx="19" ry="24" fill="#5cc8ff" ${st}/><ellipse cx="-6" cy="-20" rx="4.500" ry="7" fill="#fff" opacity=".8"/>`,'-26 -42 52 86',80],
  ['Rainbow',()=>['#ff5c5c','#ffb03f','#ffe94a','#5fdc78','#5cb8ff','#c58bff'].map((c,i)=>`<path d="M${-38+i*5} 20A${38-i*5} ${38-i*5} 0 0 1 ${38-i*5} 20" fill="none" stroke="${c}" stroke-width="5.500"/>`).join(''),'-46 -26 92 54',190],
  ['Cupcake',()=>ART.cupcake(24),'-32 -36 64 66',80],['Crown',()=>crown(0,18,1.6),'-38 -32 76 58',80],['Tree',()=>oak(0,40,24),'-30 -26 60 72',120],['House',()=>ART.house(22,['#ffd98a','#c9432f']),'-34 -32 74 62',140],['Rocket',()=>ART.rocket(18),'-26 -40 52 74',100],['Umbrella',()=>`<path d="M0 -6V22q0 8 -8 8t-7 -7" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><path d="M-32 -2A32 30 0 0 1 32 -2Q21 -10 11 -2Q0 -10 -11 -2Q-21 -10 -32 -2Z" fill="#ff86bd" ${st}/>`,'-40 -40 80 78',100]];
 const inner=h=>{const m=/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/.exec(h);return[m[2],m[1]]};
 // id: its group, then a number. The answer: its name, what to draw, the part of the drawing to show, and how wide on a page.
 function kind8(id){
  const n=+id.slice(1);
  if(id[0]==='a'&&ZOO[n])return[ZOO[n][0],standing(ZOO[n]),'-25 -28 50 60',125];
  if(id[0]==='t'&&COL[n])return[look[n]?.name||`Train ${COL[n][0]}`,plus.engine(n),'-112 -152 226 158',210];
  if(id[0]==='x'&&THINGS[n]){const t=THINGS[n];return[t[0],t[1](),t[2],t[3]]}
  const R=plus.rewards;
  if(id[0]==='g'&&R?.GAMES[n/3|0]){const g=R.GAMES[n/3|0];return[g.n,...inner(R.sticker(g,n%3+1)),80]}
  if(id[0]==='c'&&plus.special?.TRO[n]){const t=plus.special.TRO[n];return[t.n,...inner(plus.special.cup(t,1)),84]}
  return null;
 }
 const kept={};
 function pic8(id){
  const key=id[0]==='t'?id+JSON.stringify(look[+id.slice(1)]):id;if(kept[key])return kept[key];
  const k=kind8(id);if(!k)return null;const[name,art,vb,w]=k,[x,y,W2,H2]=vb.split(' ').map(Number),p=W2*.06,e=W2*.022,defs=['tube','rainbow'].map(i=>$(i)).filter(Boolean).map(d=>new XMLSerializer().serializeToString(d)).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x-p} ${y-p} ${W2+p*2} ${H2+p*2}" width="240" height="${Math.round(240*(H2+p*2)/(W2+p*2))}"><style>text{text-anchor:middle;dominant-baseline:central;font-family:"Baloo 2","Trebuchet MS",sans-serif;font-weight:800}[opacity=".25"],[opacity=".2"],[opacity=".3"]{display:none}</style><defs>${defs}<filter id="edge" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="${e}"/><feComponentTransfer><feFuncA type="linear" slope="28" intercept="-1.500"/></feComponentTransfer><feComposite in="SourceAlpha" operator="over" result="b"/><feFlood flood-color="#fff"/><feComposite in2="b" operator="in" result="w"/><feFlood flood-color="#2a1520" flood-opacity=".28"/><feComposite in2="b" operator="in"/><feOffset dy="${e*.9}" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#edge)">${art}</g></svg>`;
  return kept[key]={name,w,r:(H2+p*2)/(W2+p*2),src:'data:image/svg+xml,'+encodeURIComponent(svg)};
 }
 const isCup=i=>!!bank.prize?.['t'+(i+1)];
 const GROUPS=[['Animals','a1',()=>ZOO.map((_,i)=>i).filter(i=>met[i]).map(i=>'a'+i)],['Fun things','x0',()=>THINGS.map((_,i)=>'x'+i)],['My trains','t0',()=>COL.map((_,i)=>'t'+i)],
  ['Prizes','g2',()=>[...(plus.rewards?.GAMES||[]).flatMap((g,i)=>{const n=Math.max(plus.rewards.badgeOf(g),bank.badge[g.id]||0);return[1,2,3].filter(b=>b<=n).map(b=>'g'+(i*3+b-1))}),...(plus.special?.TRO||[]).map((_,i)=>i).filter(isCup).map(i=>'c'+i)]]];

 /* ---- The book ---- */
 const AR=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,EAR='M4 9.500H8L13 5V19L8 14.500H4ZM16.500 9Q18.500 12 16.500 15M19 6.500Q22.500 12 19 17.500';
 let s8=null,pg=-1,auto=false,group=-1,pick=-1,drag=null,q8=null,glide=0;
 const story=()=>STORIES[s8],key8=()=>`${story()[0]}-${pg}`,list8=()=>tales.p[key8()]||[],canRead=()=>voice&&sound&&sfx>0;
 const el=plus.screen({id:'tale8',title:'Story book',html:`<div class="bk8"><div class="pc8"></div><div class="tx8"><div class="wd8"></div><div class="nv8"><button data-tap="prev" aria-label="Page before">${AR('M15 4L7 12L15 20')}</button><button data-tap="read" class="rd8"></button><button data-tap="next" aria-label="Next page">${AR('M9 4L17 12L9 20')}</button></div></div></div><div class="tr8"><div class="gr8" role="group" aria-label="Which stickers?"></div><div class="st8" role="group" aria-label="Stickers to stick"></div></div>`,
  open(){page(-1,0)},close(){stop8();end8();q8=null},size(){fit8()},step(dt){read8(dt);if(glide){const b=Q('.st8');b[sideways()?'scrollLeft':'scrollTop']+=glide*dt;glide*=Math.exp(-dt*3.5);if(Math.abs(glide)<15)glide=0}},
  tap(t,b){const[a,n]=t.split(':');
   if(a==='next')return page(pg+1,1);if(a==='prev')return pg<0?shelf():page(pg-1,-1);if(a==='read'){q8?stop8():(auto=true,start8());return}
   plus.knock();if(a==='go'){auto=n==='1';page(0,1)}else if(a==='again')page(-1,-1);else if(a==='shelf')shelf();else if(a==='group'){group=+n;tray()}}});
 const scr=plus.screens.at(-1),Q=s=>el.querySelector(s),pc=Q('.pc8');if(plus.musicScreens)plus.musicScreens.tale8='think';
 const paper=()=>{plus.air('bandpass',2600,.7,.05,.05,.1,.16);plus.air('highpass',5200,.6,.018,.08,.06,.14,.06)};
 const openTale=i=>{s8=i;scr.title=story()[1];group=-1;plus.show(scr)};
 function shelf(){on8=true;book();$('book').querySelector(`[data-b8="${s8}"]`)?.focus({preventScroll:true})}
 function page(i,way){
  stop8();end8();pick=-1;pg=Math.max(-1,Math.min(NP,i));const[id,name,pages]=story(),cover=pg<0,end=pg===NP,n=cover?0:Math.min(pg,NP-1);if(way)paper();
  if(end){tales.read[id]=Math.min(999,(tales.read[id]||0)+1);save()}
  el.classList.toggle('plain8',cover||end);pc.innerHTML=scene(id,n)+(end?'<b class="ti8">The end</b>':'')+'<div class="on8"></div>';
  Q('.wd8').innerHTML=cover?`<h2>${curl(name)}</h2>${canRead()?`<button class="yes8" data-tap="go:1">${AR(EAR)}Read to me</button><button data-tap="go:0">I can read it!</button>`:`<button class="yes8" data-tap="go:0">Open the book</button>`}`
   :end?`<h2>The end!</h2><button class="yes8" data-tap="shelf">More stories</button><button data-tap="again">Read it again</button>`
   :pages[pg].map((t,k)=>k<3?`<p><span data-s8="${k}" role="button" tabindex="0">${curl(t)}</span></p>`:`<p class="ask8"><span data-s8="${k}" role="button" tabindex="0">${curl(t)}</span></p>`).join('');
  Q('[data-tap=next]').style.visibility=cover||end?'hidden':'';Q('[data-tap=prev]').style.visibility=cover?'hidden':'';Q('.rd8').style.display=cover||end||!canRead()?'none':'';
  Q('[data-tap=next]').classList.remove('hint8');label8();
  if(!cover&&!end){if(group<0)group=GROUPS[0][2]().length?0:1;tray()}draw8();fit8();
  if(way&&!calm.matches)Q('.bk8').animate([{transform:`perspective(1600px) rotateY(${way*14}deg)`,opacity:.25},{transform:'none',opacity:1}],{duration:330,easing:'ease-out'});
  if(cover)talk(name+'.');else if(end){plus.hooray();talk('The end!');party8()}else if(auto&&canRead())start8();
 }
 const party8=()=>{const g=pc.querySelector('.sc8');plus.party(g,400,300,170)};
 // The picture is always 4 by 3. The words get smaller until they fit.
 function fit8(){
  const b=Q('.bk8').getBoundingClientRect();if(!b.width)return;const tall=b.height>b.width*.95,w=tall?Math.min(b.width,b.height*.56*4/3):Math.min(b.width*.56,b.height*4/3);
  el.classList.toggle('tall8',tall);pc.style.width=w+'px';pc.style.height=w*.75+'px';el.style.setProperty('--ph',w*.75+16+'px');const d=Q('.wd8');
  let f=Math.min(40,Math.max(22,w*.066));do{d.style.fontSize=f+'px';f-=1}while(f>14&&d.scrollHeight>d.clientHeight+1);tools();
 }
 function label8(){Q('.rd8').innerHTML=q8?`${AR('M7 5V19M17 5V19')}<span>Stop</span>`:`${AR(EAR)}<span>Read</span>`;Q('.rd8').setAttribute('aria-label',q8?'Stop reading':'Read this page to me')}

 /* ---- Reading aloud, a sentence at a time, with the sentence that is being read in yellow ---- */
 function start8(k=0,one=false){if(!canRead())return;stop8();q8={k,one,t:0,w:.25,on:false};label8()}
 function stop8(){if(q8&&q8.t>=0){plus.narrator?.say('');try{speechSynthesis.cancel()}catch{}}q8=null;for(const e of el.querySelectorAll('.now8'))e.classList.remove('now8');label8()}
 function read8(dt){
  const q=q8;if(!q)return;if(q.w>0){if((q.w-=dt)>0)return;const s=Q(`[data-s8="${q.k}"]`);if(!s)return stop8();el.querySelector('.now8')?.classList.remove('now8');s.classList.add('now8');q.t=0;q.on=false;talk(story()[2][pg][q.k]);return}
  q.t+=dt;const busy=plus.narrator?.playing||window.speechSynthesis?.speaking;if(busy){q.on=true;if(q.t<25)return}
  // Nothing heard yet: a recording can take a moment to come, and some devices have no voice at all.
  if(!q.on&&q.t<7)return;
  if(q.one||q.k>=3){const all=!q.one;q8=null;Q('.now8')?.classList.remove('now8');label8();if(all)Q('[data-tap=next]').classList.add('hint8');return}
  q.k++;q.w=q.k===3?.55:.3;
 }
 const say8=e=>{const s=e.target.closest?.('[data-s8]');if(!s)return;wake();if(canRead())start8(+s.dataset.s8,true)};
 Q('.wd8').addEventListener('click',say8);Q('.wd8').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();say8(e)}});

 /* ---- The tray ---- */
 function tray(){
  Q('.gr8').innerHTML=GROUPS.map(([n,i],k)=>`<button data-tap="group:${k}" aria-pressed="${k===group}" aria-label="${n}"><img alt="" draggable="false" src="${pic8(i).src}"></button>`).join('');
  const l=GROUPS[group][2](),b=Q('.st8');b.innerHTML=l.map(i=>{const p=pic8(i);return p?`<button data-p8="${i}" aria-label="Stick on: ${esc(p.name)}"><img alt="" draggable="false" src="${p.src}"></button>`:''}).join('')+(group===0&&l.length<ZOO.length?`<small>${l.length?'Take more animals home to get more!':'Take animals home in Train maps to get animal stickers!'}</small>`:group===3&&!l.length?'<small>Win stars in any game to get prize stickers!</small>':'');b.scrollLeft=b.scrollTop=0;
 }

 /* ---- Stickers on the page. Each: id, across (0 to 800), down (0 to 600), size in percent, turned in degrees. ---- */
 const layer=()=>Q('.on8'),pose=(e,s)=>{const p=pic8(s[0]);e.style.left=s[1]/8+'%';e.style.top=s[2]/6+'%';e.style.width=p.w*s[3]/800+'%';e.firstChild.style.transform=`rotate(${s[4]}deg)`};
 function make8(s,i){const p=pic8(s[0]);if(!p)return null;const e=document.createElement('button');e.className='sk8';e.dataset.i=i;e.setAttribute('aria-label',p.name+' sticker');e.innerHTML=`<img alt="" draggable="false" src="${p.src}">`;pose(e,s);return e}
 function draw8(){const h=layer();h.innerHTML='';if(pg<0)return;const l=pg===NP?tales.p[`${story()[0]}-${NP-1}`]||[]:list8();l.forEach((s,i)=>{const e=make8(s,i);if(e)h.append(e)});tools()}
 const keep8=()=>save(),put8=s=>{const l=tales.p[key8()]||=[];l.push(s);return l.length-1};
 const pop=(f=620)=>{plus.strike(f,.05,.06,0,'wood');plus.air('lowpass',900,.7,.05,.002,.01,.05)};
 const full=()=>{if(list8().length<LIMIT)return false;plus.no();talk('This page is full of stickers!');return true};
 const noise8=id=>{if(id[0]==='a'&&!q8)cry(ZOO[+id.slice(1)][0])};
 // Where a tapped sticker lands: the emptiest of a few good places.
 function spot(){const l=list8();let best=[400,420],far=-1;for(const[x,y]of[[400,430],[250,450],[550,450],[120,440],[680,440],[330,300],[480,300],[180,290],[630,290],[400,170],[240,160],[570,160]]){const d=Math.min(260,...l.map(s=>Math.hypot(s[1]-x,s[2]-y)));if(d>far+20){far=d;best=[x,y]}}return[best[0]+Math.random()*24-12|0,best[1]+Math.random()*24-12|0]}
 function stick(id){if(full())return;const[x,y]=spot();pick=put8([id,x,y,100,0]);keep8();draw8();pop();noise8(id);const e=layer().children[pick];if(e&&!calm.matches)e.animate([{transform:'translate(-50%,40%) scale(1.5)',opacity:.4},{transform:'translate(-50%,-50%) scale(.9)',opacity:1,offset:.75},{transform:'translate(-50%,-50%)'}],{duration:320,easing:'ease-out'})}
 // The buttons for the sticker that was touched last, beside it.
 function tools(){
  Q('.tl8')?.remove();for(const e of layer()?.children||[])e.classList.toggle('pick8',+e.dataset.i===pick);const s=pg>=0&&pg<NP&&list8()[pick];if(!s||drag)return;
  const t=document.createElement('div');t.className='tl8';t.setAttribute('role','group');t.setAttribute('aria-label','This sticker');
  t.innerHTML=[['big','Bigger','M12 5V19M5 12H19'],['small','Smaller','M5 12H19'],['turn','Turn','M19 12A7 7 0 1 1 16.500 6.600M17 2.500V7H12.500'],['off','Take it off','M6 6L18 18M18 6L6 18']].map(([k,n,d])=>`<button data-k8="${k}" aria-label="${n}">${AR(d)}</button>`).join('');pc.append(t);
  const b=pc.getBoundingClientRect(),p=pic8(s[0]),k=b.width/800,h=p.w*p.r*s[3]/200*k,x=s[1]*k,y=s[2]*k,tw=t.offsetWidth,th=t.offsetHeight,up=y-h-th-8;
  t.style.left=Math.max(4,Math.min(b.width-tw-4,x-tw/2))+'px';t.style.top=(up>4?up:Math.min(b.height-th-4,y+h+8))+'px';
 }
 function tool(k){const l=list8(),s=l[pick];if(!s)return;pop(k==='off'?420:560);
  if(k==='off'){l.splice(pick,1);if(!l.length)delete tales.p[key8()];pick=-1;keep8();draw8();return}
  if(k==='big')s[3]=Math.min(300,Math.round(s[3]*1.25));if(k==='small')s[3]=Math.max(40,Math.round(s[3]/1.25));if(k==='turn')s[4]=(s[4]+20)%360;keep8();pose(layer().children[pick],s);tools()}
 const spotOf=e=>{const b=pc.getBoundingClientRect();return[(e.clientX-b.left)/b.width*800,(e.clientY-b.top)/b.height*600]};
 const over=e=>{const b=pc.getBoundingClientRect();return e.clientX>b.left-6&&e.clientX<b.right+6&&e.clientY>b.top-6&&e.clientY<b.bottom+6};
 el.addEventListener('pointerdown',e=>{
  if(drag||e.button)return;const k=e.target.closest('[data-k8]');if(k)return;
  const s=e.target.closest('.sk8'),p=e.target.closest('[data-p8]');
  if(s&&pg>=0&&pg<NP){e.preventDefault();wake();const i=+s.dataset.i,l=list8(),v=l.splice(i,1)[0],[x,y]=spotOf(e);l.push(v);pick=l.length-1;draw8();drag={id:e.pointerId,v,dx:v[1]-x,dy:v[2]-y,x:e.clientX,y:e.clientY,was:[v[1],v[2]],moved:false};tools()}
  else if(e.target.closest('.st8')){glide=0;drag={id:e.pointerId,p:p?.dataset.p8,tray:true,x:e.clientX,y:e.clientY,moved:false}}
  else if(pick>=0&&e.target.closest('.pc8')){pick=-1;tools()}
 });
 const move8=e=>{
  const d=drag;if(!d||e.pointerId!==d.id)return;if(!d.moved){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<(d.tray?10:6))return;d.moved=true;
   // Along the tray slides it, across it lifts the sticker out. Done here, because not every browser slides it well by itself.
   if(d.tray){const a=Math.abs(e.clientX-d.x),b=Math.abs(e.clientY-d.y),side=sideways();if(!d.p||(side?a>b:b>a)){d.slide=side?'X':'Y';d.at=e['client'+d.slide];d.when=e.timeStamp;d.v2=0}}
   if(d.p&&!d.slide){if(full()){drag=null;return}wake();d.v=[d.p,0,0,100,0];d.dx=d.dy=0;pick=put8(d.v);draw8();d.fresh=true}
   if(!d.slide)layer().lastChild?.classList.add('drag8');el.classList.add('hold8')}
  if(d.slide){const n=e['client'+d.slide],g=d.at-n,ms=Math.max(1,e.timeStamp-d.when);Q('.st8')[d.slide==='X'?'scrollLeft':'scrollTop']+=g;d.v2=d.v2*.5+g/ms*500;d.at=n;d.when=e.timeStamp;return}
  const[x,y]=spotOf(e);d.v[1]=Math.round(x+d.dx);d.v[2]=Math.round(y+d.dy);const q=layer().lastChild;if(q){pose(q,d.v);q.classList.toggle('away8',!over(e))}
 };
 function end8(e,lost){
  const d=drag;if(!d||e&&e.pointerId!==d.id)return;drag=null;el.classList.remove('hold8');
  if(!d.moved){if(d.v){tools();if(e&&!lost)noise8(d.v[0])}return}
  moved8=performance.now();if(d.slide){glide=e&&e.timeStamp-d.when<80?d.v2:0;return}const l=list8(),i=l.indexOf(d.v);
  // Let go outside the picture: it goes back to the tray. If the touch was cut off, it stays where it was.
  if(lost&&!d.fresh){d.v[1]=d.was[0];d.v[2]=d.was[1]}else if(i>=0&&(lost||!e||!over(e))){l.splice(i,1);pick=-1;if(!l.length)delete tales.p[key8()];pop(420);keep8();draw8();return}
  d.v[1]=Math.max(0,Math.min(800,d.v[1]));d.v[2]=Math.max(0,Math.min(600,d.v[2]));keep8();draw8();pop();if(d.fresh)noise8(d.v[0]);
 }
 let moved8=-1e9;const sideways=()=>getComputedStyle(Q('.st8')).flexWrap!=='wrap';
addEventListener('pointermove',move8);addEventListener('pointerup',e=>end8(e));addEventListener('pointercancel',e=>end8(e,true));
 el.addEventListener('click',e=>{const k=e.target.closest('[data-k8]'),p=e.target.closest('[data-p8]'),s=e.target.closest('.sk8');
  if(k){wake();tool(k.dataset.k8)}else if(p&&performance.now()-moved8>300){wake();stick(p.dataset.p8)}else if(s&&!e.detail&&pg>=0&&pg<NP){pick=+s.dataset.i;tools();Q('.tl8 button')?.focus()}});
 el.addEventListener('contextmenu',e=>{if(e.target.closest('.sk8,[data-p8]'))e.preventDefault()});
 addEventListener('keydown',e=>{if(el.hidden||e.altKey||e.ctrlKey||e.metaKey||plus.rewards?.open)return;
  const v=pick>=0&&e.target.closest?.('.sk8,.tl8')&&list8()[pick],m={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key];
  if(v&&m){e.preventDefault();v[1]=Math.max(0,Math.min(800,v[1]+m[0]));v[2]=Math.max(0,Math.min(600,v[2]+m[1]));pose(layer().children[pick],v);keep8();return}
  if(e.key==='ArrowRight'&&pg>=0&&pg<NP)page(pg+1,1);else if(e.key==='ArrowLeft'&&pg>=0)page(pg-1,-1)});
 // Back goes to the shelf first.
 {const was=$('back').onclick;$('back').onclick=()=>{if(el.hidden)return was();wake();plus.knock();shelf()}}

 /* ---- The shelf: the first page of the Sticker book ---- */
 let on8=true;
 {const was=book;book=function(){
  was();const b=$('book');let t=$('tabs9');
  if(on8){b.innerHTML=`<div id="tabs9" role="group" aria-label="Which page?">${['Animals','Games','Trophies'].map((n,i)=>`<button data-t9="${i}" aria-pressed="false">${n}</button>`).join('')}</div><p>Pick a story. Put your stickers in it!</p><div id="shelf8">${STORIES.map(([id,n],i)=>{const k=Array.from({length:NP},(_,j)=>tales.p[`${id}-${j}`]?.length||0).reduce((a,c)=>a+c,0);return`<button data-b8="${i}" aria-label="${n}${tales.read[id]?'. You read it':''}"><span>${scene(id,0)}${tales.read[id]?`<i>${AR('M5 12.500L10 17.500L19 7')}</i>`:''}</span><b>${curl(n)}</b>${k?`<small>${k} ${k===1?'sticker':'stickers'}</small>`:''}</button>`}).join('')}</div>`;t=$('tabs9');b.scrollTop=0}
  t?.insertAdjacentHTML('afterbegin',`<button data-t8 aria-pressed="${on8}">Stories</button>`);
 }}
 {const was=$('book').onclick;$('book').onclick=e=>{const s=e.target.closest('[data-b8]'),t=e.target.closest('#tabs9 button');
  if(s){wake();plus.knock();openTale(+s.dataset.b8);return}
  if(t){on8=t.hasAttribute('data-t8');if(on8){wake();plus.knock();book()}else was(e);$('tabs9')?.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});return}was(e)}}
 document.querySelector('#nmenu [data-g=pals]')?.addEventListener('click',()=>{on8=true},true);$('stars9')?.addEventListener('click',()=>{on8=false},true);

 plus.css(`#tabs9{grid-template-columns:repeat(4,1fr)!important;width:min(680px,100%)!important}@media(max-width:480px){#tabs9 button{font-size:16px!important;padding:0 2px}}
#shelf8{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}#shelf8 button{flex-direction:column;justify-content:flex-start;gap:6px;padding:10px 10px 12px;border-radius:12px 22px 22px 12px;border-left:14px solid #d3203a;background:#fff;color:var(--ink);line-height:1.1}#shelf8 button:nth-child(2){border-color:#3f9a4b}#shelf8 button:nth-child(3){border-color:#f26a1b}#shelf8 button:nth-child(4){border-color:#3a8fd0}#shelf8 button:nth-child(5){border-color:#128a8f}#shelf8 button:nth-child(6){border-color:#7a3aa3}#shelf8 button:hover{background:#fff3c4}#shelf8 span{position:relative;display:block;width:100%;aspect-ratio:4/3;border-radius:10px;overflow:hidden}#shelf8 svg{stroke:none;fill:initial}#shelf8 b{font-size:clamp(19px,2.600vw,25px)}#shelf8 small{font-size:17px}#shelf8 i{position:absolute;right:8px;top:8px;width:42px;height:42px;border-radius:50%;background:#5fdc78;border:3px solid #fff;display:grid;place-items:center}#shelf8 i svg{width:28px;height:28px;fill:none;stroke:var(--ink);stroke-width:4}@media(max-width:700px){#shelf8{grid-template-columns:1fr 1fr;gap:10px}#shelf8 button{padding:7px 7px 9px;border-left-width:9px}}
.sc8{position:absolute;inset:0;width:100%;height:100%;display:block}.sc8 text{text-anchor:middle;font-weight:800}
#tale8:not([hidden]){display:flex;flex-direction:column;gap:10px;padding:12px max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));background:#8a5a33 repeating-linear-gradient(92deg,#0000 0 90px,#0000000f 90px 94px,#ffffff0a 94px 180px)}#tale8{user-select:none;-webkit-user-select:none}#tale8 img{display:block;pointer-events:none;-webkit-user-drag:none}
.bk8{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.pc8{position:relative;flex:none;z-index:2;border-radius:16px 4px 4px 16px;background:#fff;box-shadow:0 0 0 8px #fffaf0,0 8px 0 8px #0003}.pc8>.sc8{border-radius:10px 2px 2px 10px}.on8{position:absolute;inset:0}
.tx8{flex:1 1 0;min-width:0;max-width:620px;align-self:center;height:min(100%,var(--ph,100%));display:flex;flex-direction:column;gap:8px;margin-left:8px;padding:14px 16px 12px 22px;border-radius:4px 18px 18px 4px;background:linear-gradient(90deg,#e9dcc4,#fffaf0 26px);color:var(--ink);box-shadow:0 8px 0 #0003}
.wd8{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:safe center;gap:.42em;overflow:hidden;font-weight:700;line-height:1.22}.wd8 p{margin:0}.wd8 [data-s8]{cursor:pointer;border-radius:9px;padding:.04em .2em;margin:0 -.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone}.wd8 .now8{background:#ffe27a}.wd8 .ask8{margin-top:.2em;padding:.35em .55em;border-radius:16px;background:#d9f0ff;font-size:.82em;font-weight:800}.wd8 h2{margin:0 0 .3em;text-align:center;font-size:1.35em;line-height:1.08}.wd8>button{align-self:center;width:min(330px,100%);min-height:64px;font-size:25px;background:#f6e3e7;color:var(--ink)}.wd8>button:hover{background:#ffeaa3}.wd8>.yes8{background:#5fdc78}.wd8>.yes8:hover{background:#4fcf69}.wd8>button svg{width:32px;height:32px}
.nv8{display:flex;gap:10px;justify-content:space-between}.nv8 button{min-height:62px;min-width:72px;padding:0 12px;border:4px solid var(--ink);border-radius:20px;background:#fff;color:var(--ink);font-size:21px}.nv8 button:hover{background:#ffeaa3}.nv8 svg{width:34px;height:34px}.nv8 [data-tap=next]{background:var(--signal)}.hint8{animation:beat .8s ease-in-out infinite}
.ti8{position:absolute;left:50%;top:7%;translate:-50% 0;width:max-content;max-width:90%;padding:.1em .6em;border-radius:18px;background:#fffaf0;border:4px solid var(--ink);color:var(--ink);font-size:clamp(20px,4.400vmin,38px);line-height:1.1;text-align:center;z-index:1}
.tr8{flex:none;display:flex;gap:10px;align-items:stretch;min-height:0;padding:7px;border-radius:20px;background:#fff6e4}.plain8 .tr8{display:none}.gr8{flex:none;display:flex;gap:6px}.gr8 button{width:62px;min-height:62px;height:auto;padding:5px;border-radius:15px;background:#eadfce}.gr8 button:hover{background:#ffeaa3}.gr8 button[aria-pressed=true]{background:var(--maroon)}.gr8 img{width:100%;height:46px;object-fit:contain}
.st8{flex:1;min-width:0;display:flex;gap:6px;overflow-x:auto;overscroll-behavior:contain;touch-action:none;align-items:center;scrollbar-width:thin}.st8 button{flex:none;width:80px;height:76px;padding:3px;border-radius:14px;background:none;touch-action:none}.st8 button:hover{background:#ffeaa3}.st8 img{width:100%;height:100%;object-fit:contain}.st8 small{flex:none;max-width:190px;padding:0 10px;color:var(--ink);font-size:17px;font-weight:800;line-height:1.15}
.sk8{position:absolute;translate:-50% -50%;min-height:0;height:auto;padding:0;border-radius:12px;background:none!important;touch-action:none;cursor:grab}.sk8 img{width:100%;height:auto}.sk8:focus-visible{outline:4px solid var(--signal)}.sk8.pick8{z-index:1}.sk8.drag8{z-index:5;cursor:grabbing;scale:1.1}.sk8.away8{opacity:.5}.plain8 .sk8{pointer-events:none}
.tl8{position:absolute;z-index:6;display:flex;gap:5px;padding:5px;border-radius:20px;background:#fff6e4;box-shadow:0 0 0 3px var(--ink)}.tl8 button{width:52px;min-height:52px;padding:0;border-radius:15px;background:#8fd3f4;color:var(--ink)}.tl8 button:hover{background:#ffeaa3}.tl8 svg{width:30px;height:30px}.tl8 [data-k8=off]{background:#ff9d93}
.tall8 .bk8{flex-direction:column}.tall8 .pc8{border-radius:16px 16px 4px 4px}.tall8 .pc8>.sc8{border-radius:10px 10px 2px 2px}.tall8 .tx8{width:100%;max-width:none;margin:8px 0 0;padding:14px 16px 10px;border-radius:4px 4px 18px 18px;background:linear-gradient(#e9dcc4,#fffaf0 20px);min-height:0;height:auto}
@media(max-width:620px){.tr8{flex-direction:column;gap:5px}.gr8 button{flex:1;min-height:52px}.gr8 img{height:40px}.st8{flex:none}.st8 button{width:74px;height:68px}}
@media(max-height:480px) and (min-width:560px){#tale8:not([hidden]){flex-direction:row;padding-block:8px}.bk8{min-width:0}.tr8{width:172px;flex-direction:column;gap:5px;padding:5px}.gr8{flex-wrap:wrap}.gr8 button{flex:1 0 40%;width:0;min-height:48px;padding:2px}.gr8 img{height:32px}.st8{flex:1;min-height:0;flex-wrap:wrap;overflow:hidden auto;touch-action:none;align-content:flex-start;gap:4px}.st8 button{width:76px;height:66px;touch-action:none}.tx8{padding:8px 10px 8px 16px;gap:4px}.nv8{gap:6px}.nv8 button{min-height:48px;min-width:52px;border-width:3px;font-size:17px;padding:0 8px}.nv8 svg{width:26px;height:26px}.wd8>button{min-height:50px;font-size:20px}}
@media(prefers-reduced-motion:reduce){.hint8{animation:none}}`);
 plus.add({id:'stories',name:'Story books'});
 plus.stories={STORIES,SCENE,open:openTale,page,scene,pic:pic8,get at(){return{s:s8,pg,auto,q:q8,pick,drag}},groups:GROUPS};
}

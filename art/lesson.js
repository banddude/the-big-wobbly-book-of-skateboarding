'use strict';
// Grass practice, the push sequence, and Bunny's first ride.
const {at,board,shoe,group,ink,p,l,e,f,pad,u,wash}=require('./gear');
const {arm,body,tail,sweater}=require('./players');
const bunny=require('./bunny');
const turtle=require('./turtle');
const birds=require('./birds');
const {field,blades,marks,speed}=require('./park');
const defs=
  wash('ls-mint',['#9fcfc1','#c2e3d7','#a6cec2','#71a79b'],'1','.15')+
  wash('ls-rose',['#dd9a9e','#ffd1c8','#f1b2ae','#d98a96'],'1','.18')+
  wash('ls-grass',['#e4e7c7','#d5dbad','#c0c999'])+
  wash('ls-shade',['#bfc490','#9da370'])+
  wash('ls-path',['#eee2da','#e7dcd9','#eddfd4'])+
  wash('ls-sky',['#d8efeb','#e2f0e8','#fff5de'])+
  wash('ls-trees',['#d4dea6','#c1d399','#a2b889'])+
  wash('ls-trunk',['#f0d0ad','#d8aa88','#b9937d']);
const cream='#fffaf1';
function birdsEyeDeck(){
  let hardware='';
  for(const cx of [-49,49])for(const i of [-9,9])for(const j of [-6.6,6.6]){
    hardware+=at(cx+i,j,e(0,0,2.6,2.62,'#4d454b')+e(-.45,-.5,1.88,1.85,'#847c82')+
      l('M-1.2-.25l2 .6M.2-1.25l-.5 2','#594c56',.9));
  }
  return group('deck-and-hardware',
    p('M-66-29C-108-30-109 30-66 29Q-3 28 66 29C109 30 107-30 67-29Q0-28-66-29Z',u('g-maple'),ink,3)+
    l('M-92-2Q-91-24-70-26M-88 13Q-82 27-61 26L59 26Q83 28 90 10','#fff4df',1.65)+
    p('M-66-25C-103-26-101 24-65 24Q-2 23 67 24C104 24 99-26 67-25Q-4-24-66-25Z',u('g-grip'),ink,1.6)+
    f('M-88 0Q-86-23-65-23H32L-59-21Q-81-20-88 0M65-23Q84-23 88-7Q81-20 65-23','#aaa3a7')+
    f('M-85 10Q-77 20-57 20H55Q80 21 87 7Q85 21 67 22L-68 22Q-81 20-85 10','#625863')+
    l('M-80-3l2-1M-75-6l.8-.4M-69 5l1 0M-30 14l1-.4M-29 8l2 0M5-16l1-.2M22 4l1-1M76-7l1 0','#ada1a4',1.3)+
    l('M-79 3l1-.3M-48-15l1 .2M-23 11l1-.7M-16 14l3-.3M19 11l1-.3M79 5l2-.7','#676068',1.5)+hardware);
}
// Local negative y is the toe. Keep the L and R readable after rotating each shoe.
function topShoe(x,y,left,forward){
  const color=left?'ls-mint':'ls-rose';
  const letter=left?'M-4-6V6H4':'M-4 6V-6Q4-7 4-2Q4 1-4 1M0 1L5 6';
  const lace='M-7-14H7L-7-8H7L-7-2H7M-7-14L7-8M-7-8L7-2';
  const angle=forward?90:180;
  const shoeArt=p('M-16-11C-16-22-10-33 3-32Q19-32 16-10Q12-1 13 13Q15 32-1 32Q-16 33-14 12Z',u('g-sole'),ink,2.8)+
    p('M-13-10Q-12-29 3-29C14-29 15-19 12-10Q8-1 10 16Q11 29 0 29Q-13 29-11 13Z',u(color),ink,1.6)+
    f('M10-22Q14-16 10-7Q7-3 8 12Q9 26 3 26Q7 21 5 9Q4-2 8-12Q11-19 10-22',left?'#7cad9e':'#c57c81')+
    l('M-11-10L-9 6M-9 9l.3 2M-8 22Q-2 27 7 22','#fff8ed',1.65)+
    p('M-12-17Q-8-29 3-29Q12-29 13-18Q1-22-12-17Z',u('g-sole'),ink,1.5)+
    l('M-8-21Q1-26 10-22','#cbb4a3',1.05)+
    l('M-6-23Q-3-27 3-27','#fff',1.7)+
    p('M-8-16Q-1-18 9-16L8 0Q0 3-8 0Z',left?'#86a9a1':'#c58e91','#806873',1.1)+
    l(lace,'#765d65',3.85)+l(lace,'#fff8e8',2);
  return group(left?'left-shoe':'right-shoe',
    at(x,y,shoeArt,angle,left?1:-1,1)+at(x+(forward?-14:0),y+(forward?0:-13),l(letter,'#493a45',3)));
}
function counter(n){
  const digit=['M-5-4L1-9L1 9M-4 9H6','M-6-4Q-3-14 5-8C12-2-5 3-6 9H7','M-6-7C3-14 11-5 0-1Q9-1 6 6Q2 12-6 7'][n];
  return at(0,-78,e(0,0,18,18,'#daece0')+l(digit,'#356a61',3.7));
}
function feet(){
  const forwardArrow=l('M105 0H128M118-9L130 0L118 9',ink,4.8);
  const stage=i=>group(['push','back-foot','pivot'][i],counter(i)+birdsEyeDeck()+
    topShoe(i===2?49:40,0,true,i!==2)+
    topShoe(i===0?-11:-49,i===0?57:0,false,i===0)+
    forwardArrow+
    [l('M-54 51h-15M-58 59h-23M-53 66h-9','#d88384',3.25),
      l('M-3 61Q-33 67-45 42M-49 53L-46 39L-32 44','#bd676e',3.3),
      l('M12-16Q20-46 43-46M34-55L46-46L35-38','#499686',3.3)][i]);
  return group('regular-stance-sequence',at(-250,0,stage(0))+stage(1)+at(250,0,stage(2)));
}

// Straight-on sneaker. Both toes face the reader when both feet cross the deck.
function across(x,y,s){
  return at(x,y,group('sneaker',
    p('M-18-8L-15-22Q-13-29-8-27Q0-33 8-27Q14-29 16-20L19-8Q1-2-18-8Z',u('g-leather'),ink,2.8)+
    p('M-9-12L-8-24Q0-29 8-24L10-10Z','#dfc8b7','#b58c79',1.7)+
    l('M-8-23L9-19M-8-19L8-23M-9-17Q1-21 9-16','#9c796d',3.65)+
    l('M-8-23L9-19M-8-19L8-23M-9-17Q1-21 9-16','#fffbee',1.9)+
    p('M-18-9Q-15-15-3-15Q16-16 18-8Q16-3 0-4Q-15-3-18-9Z',u('g-sole'),'#ad897c',1.4)+
    l('M-13-10Q-7-14 4-13','#fffefa',1.85)+
    p('M-18-9Q-21-2-14-1Q-1 1 14-1Q21-2 18-9Q0-6-18-9Z',u('g-sole'),ink,2.6)+
    l('M-12-5Q0-3 11-5','#c9ad9b',1)
  ),0,s,1);
}
// An adult kneels next to the tail, holding it steady for the first try.
function helper(){
  const skin=u('tu-skin');
  const shoulder=p('M-57 24C-75-6-47-71-14-69Q17-70 36-29C47-7 37 16 26 23Z',u('tu-horn'))+
    l('M-25-60Q-1-19 8 14M-41-24Q-1-6 38-23M-25 3Q0 8 33 1','#b47d6c',1.9);
  const shell=p('M-48 21C-89 5-78-44-49-67Q-25-87 1-67Q-29-33-36 15Z',u('tu-ridge'))+
    p('M-58 4Q-84-23-46-65Q-27-79-8-65C-28-51-35-14-41-1Z',u('tu-shell'),ink,2.5)+
    l('M-54-55Q-27-51-36-19L-62-10M-31-45L-24-42M-62-10L-55-1','#956051',2.1)+
    l('M-66-18Q-65-34-53-48M-49-53L-45-57','#ffe3bd',2.6);
  const hand=p('M-6-46Q-28-22-15-8C-6-1 8-10 12-22Q20-39 11-45Q2-53-6-46Z',skin,ink,3.2);
  const head=p('M-57 9C-63-20-50-58-8-61C29-64 57-43 60-5Q64 34 25 45C-10 54-52 40-57 9Z',u('tu-hard'))+
    l('M-53-13Q-44-50-14-54M-8-55L-2-55','#fff7dc',3.3)+
    e(3,-43,5.6,5.2,ink)+e(33,-34,5.3,5.4,ink)+
    p('M-44 3Q-37-27 10-23Q61-20 59 7Q56 40 17 48Q-38 52-44 3Z',u('tu-liner'),ink,2.7)+
    p('M-37 10Q-27-22 14-16Q57-14 56 19Q52 52 16 53Q-33 55-37 10Z',u('tu-cheek'),ink,2.7)+
    f('M-32 6Q-10-16 14-9Q41-10 53 15Q50-8 15-14Q-19-19-32 6','#c0c898')+
    e(-17,30,12,10,u('tu-rose'))+e(46,30,9,10,u('tu-rose'))+
    e(-4,20,6.8,8.7,ink)+e(38,19,6.6,8.4,ink)+
    e(-3,16,1.8,1.8,cream)+e(39,15,1.8,1.8,cream)+
    e(14,24,1.25,1.55,'#948061')+e(20,24,1.25,1.55,'#948061')+
    l('M-13 3Q-10 7-3 3M34 2Q36 6 44 4M11 31Q17 37 23 30',ink,2.05)+
    p('M-49 17Q-28 43-13 46L-16 52Q-42 44-53 22Z',u('g-strap'),ink,2)+
    at(-23,44,p('M-8-4Q0-7 7-4V5H-8Z',u('g-pad'),ink,2),30)+
    e(-49,14,4.2,4.8,ink)+e(-50,12,1.35,1.2,'#c1d5bd');
  return group('steadying-grown-up',at(-154,9,
    shoulder+shell+at(-4,18,hand,67)+
    p('M-39 25Q-61 23-49 1Q-38-13-26-9Q3-2-6 17Q-11 29-39 25Z',skin)+
    at(-54,27,shoe(0,0,-1,.94),22)+shoe(25,30,1,.9)+pad(-30,4,24,.94)+pad(17,-8,-4,.89)+
    p('M-24-45Q-32-16-6-8Q22 1 57-16L62-38L25-37Q-2-63-24-45Z',skin)+
    l('M-16-36Q-15-26 1-23','#fff5da',2.7)+
    pad(-7,-25,-5,.84)+at(42,-24,p('M-9-12Q-4-16 8-15L10 15Q-1 19-8 13Z',u('g-strap'),ink,2.6)+
      l('M-5-10l9-1','#c3adb5',2),-9)+
    at(5,-99,head,12,1.025)));
}
function steadyingPaw(){
  return at(-86,-12,
    p('M-16-5Q-13-19 1-17Q16-18 16-2Q18 10 11 9Q6 15 0 11Q-9 15-16 7Z',u('tu-skin'),ink,2.6)+
    l('M-1 11L-1 4M11 9L10 4',ink,1.75)+l('M-11-7Q-8-13 0-13','#fff9de',2.3),-8,.9);
}
function balance(i){
  const bend=i===1,step=i===2;
  const face=[[2,-145,-2], [9,-110,9],[36,-117,3]][i];
  const chest=[[0,-75,0],[-3,-51,7],[27,-59,12]][i];
  const arms=[
    [[-25,-76,-41,-67,-53,-63],[25,-74,51,-76,69,-62]],
    [[-22,-54,-51,-65,-77,-73],[29,-58,66,-59,80,-56]],
    [[6,-65,-36,-62,-56,-53],[49,-64,80,-62,103,-70]]
  ][i];
  const torso=at(chest[0],chest[1],sweater('B',1),chest[2],1,bend?.79:.99);
  const upper=arms.map(a=>arm('B',a)).join('')+
    at(face[0],face[1],bunny(i===0?'calm':'happy',1,bend?-17:-3),face[2]);
  const ku=bend?60:46;
  let legs='';
  if(step){
    const trail='M21-35Q-1-19 0 5L-1 28';
    const lead='M39-37L56-32L50-17';
    legs=l(trail,ink,32)+l(trail,u('bu-fur'),26)+l(lead,ink,32)+l(lead,u('bu-fur'),26)+
      shoe(0,48,1,.94)+shoe(51,0,1,.91)+torso+pad(0,6,7,.87)+pad(57,-31,7,.84);
  }else{
    for(const sign of [-1,1]){
      const d=`M${sign*22} ${bend?-30:-38}L${sign*ku} -36L${sign*49} -20`;
      legs+=l(d,ink,31)+l(d,u('bu-fur'),25)+across(sign*49,0,sign);
    }
    legs+=torso+pad(-ku,-34,-8,.91)+pad(ku,-34,8,.91);
  }
  return group(['B-stand','B-bend','B-step-off'][i],
    at(chest[0]-33,chest[1]+21,tail('B'))+legs+upper);
}
function steps(){
  const deck=i=>board(0,0,0,1,true)+balance(i);
  return group('grass-rehearsal',
    field(151,34,405,39)+
    e(-131,36,112,9,'#b6b984')+e(217,34,79,8,'#b6b984')+e(443,40,80,10,'#b6b984')+
    blades(-233,43,.68)+blades(329,35,.78)+blades(508,54,.6)+blades(137,47,.56)+
    helper()+deck(0)+steadyingPaw()+at(219,0,deck(1))+at(434,0,deck(2))+
    blades(-36,47,.7)+blades(287,49,.58)+blades(359,53,.69)+
    l('M114-139Q110-113 117-90M105-99L117-87L126-101','#d3838b',3.8)+
    l('M402 14Q399 31 408 41M395 36L409 43L409 28','#d3838b',3.8));
}

// A warm morning in the park, with an unbroken strip of clear pavement.
function trees(x,y,size,flip=1){
  const bough=(x,y,s,angle,c)=>at(x,y,
    p('M-33 34C-64 26-71 4-51-16Q-61-38-32-45C-22-68 17-59 21-45Q47-48 50-23C73-6 55 17 45 18Q39 44 13 36Q-14 54-33 34Z',c,'#94a87d',1.9)+
    f('M-53 11Q-41 20-29 17Q-15 33-1 24Q21 31 31 14Q47 13 56-6Q62 10 43 16Q37 41 13 34Q-14 51-33 32Q-48 29-53 11','#a2b980')+
    f('M-46-21Q-49-40-28-40Q-22-56 3-51C-5-50-20-41-20-32Q-40-33-46-21','#e6e9af')+
    l('M-26-21Q-26-15-21-15Q-17-15-16-21M-12-12Q-6-4 0-13M18-21Q21-14 26-20M25-6Q29 3 35-5','#a3af73',2.4)+
    l('M-43-3l3-4M-36-7l3-2M9 13l1-3','#ecedb6',2.5),angle,s);
  return at(x,y,group('park-tree',
    bough(16,-133,1.15,-6,u('ls-trees'))+bough(-31,-91,.72,-5,'#bdd69a')+
    p('M-24 1Q-10-23-13-61Q-17-77-39-94Q-31-99-8-81L-2-138L6-142L7-105Q14-104 32-127L37-124Q28-100 8-89Q4-38 19-4Q6 2-24 1Z',u('ls-trunk'),'#a48370',2.1)+
    l('M-6-64Q-5-39-11-17M-31-91L-22-83M-3-85L0-107','#ffddb1',2.9)+
    l('M0-28Q6-13 7-10M-1-55L1-45M-5-52Q-4-40-5-33','#b4826f',1.8)+
    bough(-21,-146,.77,6,u('ls-trees'))+bough(41,-135,.64,9,'#c6d998')+
    bough(10,-185,.86,6,u('ls-trees'))),0,flip*size,size);
}
function canopy(){
  const cloud=(x,y,s)=>at(x,y,
    f('M-64 0Q-69-12-48-13C-43-32-26-30-17-26C-8-56 32-39 32-20Q55-20 53-8Q77-3 56 3Q-6 8-64 0',cream)+
    f('M-44 4Q-7 6 21 3Q9 14-44 4','#f6eddc'),0,s);
  return group('park-sky',
    f('M29 272Q22 210 82 151Q60 74 158 89C218-12 271 47 294 30C369-21 453 17 474 64C512 35 592 38 604 118C658 131 689 192 670 267Z',u('ls-sky'))+
    e(460,84,46,46,u('pk-sun'))+cloud(215,82,.86)+cloud(442,123,.61)+cloud(596,140,.68)+
    f('M41 247Q119 160 186 188Q232 162 268 171C395 106 449 221 510 190Q584 165 654 222L634 276L84 293Z','#cddcbb')+
    f('M31 276C49 206 141 176 201 220Q287 183 364 228Q526 140 651 227Q700 264 626 300L36 301Z','#bcd09c')+
    trees(169,234,.61)+trees(96,249,.99,-1)+trees(552,246,.57,-1)+trees(619,260,.91)+
    f('M9 333C-13 272 43 254 126 248C197 238 290 243 362 239C503 228 614 254 674 279Q700 294 687 326C589 334 406 342 266 338Q121 350 9 333',u('ls-grass'))+
    l('M98 260Q138 253 164 254M185 251L212 249M408 247Q527 234 628 272','#e8e8bf',3));
}
function verge(){
  const details=[[35,362,2],[65,350,2],[101,375,3],[122,360,2],[178,386,2],[215,366,3],[204,415,1],
    [391,331,2],[482,356,2],[536,343,3],[553,393,1],[499,410,2],[583,396,2],[619,355,2],[666,365,2]];
  let glints='';
  for(const [x,y,k]of details){
    glints+=at(x,y,l('M0 0l6-1M11-3l1-.1','#cfbcb6',1.4)+l('M3 2l5-.6','#fff3dc',1.6),-k,k/2);
  }
  return group('pavement',
    f('M6 329C74 304 154 318 272 308C484 291 601 298 674 310Q691 313 696 331Q709 365 666 397Q602 451 517 445C453 486 352 468 285 468C143 458 76 447 55 407Q-15 378 6 329Z',u('ls-path'))+
    l('M24 331Q67 321 173 322M500 310Q626 310 671 321M104 396L166 391M544 376L585 374','#fff0de',3.2)+
    glints+
    f('M50 401Q151 446 335 444C440 453 566 447 670 393Q662 429 569 448C540 486 439 467 389 477C290 504 240 465 196 464C144 474 74 440 50 401Z',u('ls-grass'))+
    l('M101 428Q177 451 219 449M412 456Q522 459 619 423','#edf0c6',3.2));
}
function cheering(x,y,who,angle,size){
  const pose=who==='K'?
    {turn:1,m:'grin',angle:6,tailAt:[-30,-49,-14,.76],arms:[[-23,-77,-6,-57,16,-77],[29,-77,64,-61,42,-87]],forward:[0,1]}:
    {turn:1,m:'happy',angle:-8,arms:[[-28,-75,-68,-96,-59,-117],[22,-76,63,-85,65,-110]]};
  return at(x,y,e(0,1,61,7,'#a6b681')+body(who,'celebrating',pose)+
    (who==='K'?marks(69,-89,52,.81):marks(83,-130,37,.85)),angle,size);
}
function cruising(){
  const rear='M-25-44Q-42-39-43-39L-48-20';
  const front='M14-40Q43-32 56-34L48-17';
  const knee=(d,x)=>l(d,ink,34)+l(d,u('bu-fur'),28)+across(x,0,x<0?-1:1);
  return group('B-first-ride',
    e(0,35,97,8,'#cdbcc0')+e(-51,34,15,3,'#ac969b')+e(51,34,15,3,'#ac969b')+
    board(0,0,0,1,true)+at(-42,-48,tail('B'))+
    knee(rear,-48)+knee(front,49)+
    at(-4,-66,sweater('B',1),8)+
    pad(-43,-38,-6,.95)+pad(55,-35,12,.93)+
    arm('B',[28,-78,56,-78,78,-81])+
    arm('B',[-27,-78,-57,-64,-86,-56])+
    at(9,-135,bunny('happy',1,-27),3));
}
function dandelion(){
  let petals='';
  for(let i=0;i<17;i++)petals+=at(0,-28,
    p('M0 0Q-5-11-2-15Q1-18 2-13Q3-7 0 0Z',i%2?'#ffd284':'#f9b85a','#da9b56',.85),i*360/17);
  return group('dandelion',
    l('M0-1Q-4-18 0-29','#808957',3)+
    p('M1-3Q-17-3-22-19L-14-15L-15-19Q-4-17 1-3M2-4Q6-13 16-14L14-10L24-11Q18-2 2-4Z','#9db574','#768a55',1.5)+
    petals+e(0,-28,5,5,'#eca456')+l('M-3-31L-2-32M1-29L2-29','#ffe49e',1.8));
}
function first(){
  return group('the-first-ride',canopy()+
    e(573,275,108,13,'#b5be87')+at(569,271,turtle('parent'),0,-.79,.79)+
    cheering(72,264,'S',0,.51)+cheering(170,260,'K',0,.55)+
    blades(65,299,.72)+blades(224,299,.93)+blades(467,283,.6)+blades(658,283,.9)+
    blades(655,305,.67)+blades(143,289,.74)+blades(23,297,.75)+
    at(204,121,birds('jay-fly'),-8,-.48,.48)+
    verge()+speed(168,339,1.4)+speed(185,363,.77)+
    at(339,360,cruising(),0,1.43)+
    blades(124,442,1.05)+blades(566,447,1.21)+blades(496,458,.8)+blades(312,469,.91)+
    blades(600,429,.93)+blades(243,455,.64)+blades(425,450,.71)+
    at(169,453,dandelion(),-12,1.18)+at(551,449,dandelion(),9,.83)+at(521,458,dandelion(),-7,.66));
}
module.exports={first,steps,feet,defs};

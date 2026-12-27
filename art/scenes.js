'use strict';
const {at,f,l,e,p,board,ink,group,u}=require('./gear');
const {standing,riding,sit,arm,paw,hugBoard,longKitty,rear}=require('./players');
const {field,blades,shadow,bag,marks,speed,heart,leaf,cone,bench,worm,daisy,hills}=require('./park');
const birds=require('./birds'), turtle=require('./turtle'), kit=require('./kit');
const classroom=require('./classroom');
const grass=()=>field(-1,2,188,22)+blades(-163,-1,.84)+blades(145,6,.69)+blades(-23,18,.62);
function skate(x,y,figure='',s=1,a=0){
  return at(x,y,shadow(0,34+Math.abs(a)*.72,86,8)+at(0,0,board(0,0,0,1,!figure)+figure,a),0,s);
}
function ground(x,y,figure,s=1){
  return at(x,y,shadow(0,0,66,8)+figure,0,s);
}
function cover(){
  const {tree}=require('./ending');
  const sky=e(278,-229,76,76,u('en-sun'))+
    f('M-526-86C-402-183-341-114-261-135C-151-152-130-200 4-171C122-159 116-137 194-145Q372-208 527-104L507-39L-469-20Z','#e4ced2')+
    f('M-525-80C-357-98-358-179-176-120Q14-60 181-126Q400-176 533-72L451 22H-424Z',u('en-day'))+
    at(-166,-247,f('M-93 4C-101-5-83-28-50-18Q-21-65 20-27Q47-34 64-13Q111-17 91 3Q36 16-93 4',u('en-cloud'))) +
    tree(496,-71,1.27)+tree(-311,-59,1.02)+tree(-517,-43,.74)+tree(93,-104,.67,false);
  const ground=field(0,-9,557,97)+
    f('M-548-31C-335 5-141-66 119-40Q354-27 521-64C612-14 478 53 295 60Q104 51-29 62C-112 73-565 102-548-31',u('en-path'))+
    l('M-359 65L-285 62M-112 21Q-58 17-35 19M165 50L251 42M423 30l55-8','#fff9eb',6)+
    blades(-279,65,1.3)+blades(381,57,1.1)+blades(149,65,1.31);
  return group('crew-in-motion',sky+ground+
    skate(13,-15,riding('S','ride'),.89,-4)+at(-5,-239,birds('jay-fly'),-7,.78)+
    skate(199,0,turtle('ride'),.96)+skate(403,-20,birds('ride'),1,-3)+
    skate(-193,2,riding('K'),.99,2)+skate(-422,13,riding('B'),1.19,3)+
    speed(542,-48,.73)+daisy(-245,78,1.2,-14)+daisy(291,64,1.3,12));
}
function crew(){
  const lineup=[birds('stand'),standing('K'),standing('B'),turtle('stand'),standing('S'),birds('jay-stand')];
  const pos=[0,174,321,457,597,778];
  return lineup.map((art,i)=>ground(pos[i],0,art)).join('');
}
function gear(){
  return shadow(-77,0,100,8)+shadow(75,1,75,7)+
    at(-61,0,sit('K','gear'))+at(89,0,sit('B','gear'))+
    marks(156,-166,27,.9)+blades(-210,0,.67)+blades(174,2,.65);
}
function earthworm(){
  return field(0,64,205,26)+daisy(-183,75,1.14,-14)+daisy(180,75,1.04,9)+
    blades(-77,63)+blades(69,66,.79)+blades(41,80,.61)+
    at(-16,77,worm(0,0),0,.86)+board(0,1,0,1.99,true);
}
function carve(){
  const tracks=l('M54-143C173-114 153-66 42-38C-155 9-117 49-13 61M73-147C186-112 163-62 56-33Q17-22-5-15M-97 23Q-98 54-34 65','#d9c4c8',3);
  return tracks+cone(98,-119,.76)+cone(-160,42,1.06)+skate(9,6,turtle('carve'),1.02,6);
}
function comfort(){
  // Tuck Bunny's sleeve behind both shoulders. Her paw rests on the far shoulder.
  return field(16,4,261,55)+blades(-211,5,.8)+blades(-32,32,.73)+blades(66,14,.65)+
    at(-51,0,arm('B',[72,-60,10,-81,-47,-56]))+
    at(53,1,sit('B','comfort'))+at(-50,-1,sit('S','comfort'))+
    at(-95,-56,p('M-8-4Q-7-16 5-15Q14-13 12-3L7 6L-7 5Z',u('g-rose'),ink,2.3)+
      l('M-8-6Q-2-10 11-7',ink,4)+at(2,5,paw('B','hold'),37,.9))+
    daisy(-161,9,1.03,8)+daisy(110,31,1,-6)+at(184,4,board(0,0,0,.72,true),10);
}
function park(){
  const ramp=p('M110-24C166-24 211-65 225-145H259V24H63Z','#eae0de','#bba9af',2.5)+
    l('M227-141H258','#b4acb5',8)+l('M226-144H257','#fdf3dc',2);
  return field(-82,14,165,24)+ramp+
    f('M-12 34C-42-14 41-14 92-14H258Q270 26 245 37Q14 60-12 34','#e7dfe1')+
    blades(-236,18)+blades(-79,26,.7)+blades(239,-10,.8)+
    bench(-128,-22,132,true)+at(-194,4,sit('B','watch'),0,.97)+at(-69,1,birds('watch'),0,.87)+
    skate(146,-4,riding('S','coast'),1.03,-3);
}
function water(){
  return shadow(0,10,110,11)+bench(-4,-24,103)+
    at(0,0,sit('S','drink'))+
    at(28,-127,at(0,37,kit.bottle()),-53,1.05)+
    at(46,-86,paw('S','hold'),-39,.93)+blades(-127,12,.75)+blades(109,11,.64);
}
function chalk(){
  let dots='';
  for(let i=0;i<15;i++)dots+=e(-171+i*9,19+(i%4)*1.25,.7+i%3*.23,.95,'#fff3d9');
  return e(0,4,249,70,u('pk-pave'))+blades(-174,-36)+blades(129,-41,.73)+blades(-15,57,.8)+
    l('M-66 4L-161-5L-203 32L-46 46L-5 9L-66 4','#fffaf3',5)+
    l('M-70 8L-155 0M-63 49L-128 43M-36 41l22-21','#f5ebdf',1.5)+
    dots+at(36,0,turtle('chalk'))+skate(156,11,'',.84,-9);
}
function sunset(){
  return hills()+field(0,-31,379,83)+blades(-195,-81,.9)+blades(182,-93,.75)+
    at(-107,0,rear('S'),4,.94)+at(115,-4,rear('K'),-2,1.01)+at(0,5,rear('B'),0,1.02)+
    at(-274,-16,board(0,0,0,.61,true),-12)+at(268,-13,board(0,0,0,.67,true),11)+
    blades(-192,16,.76)+blades(102,21,.7)+blades(309,9,.71)+
    daisy(-339,-16,.86,-12)+daisy(355,-15,.82,11)+daisy(-188,31,1.1,7)+daisy(169,29,1.12,-4);
}
const {first,steps,feet}=require('./lesson');
const {turn,shout,search,ant}=require('./triumph');
const {distance,home}=require('./ending');
const {flap,check,race,lines,again,book,daisies,sketch}=require('./vignettes');
const scenes={
  first,steps,feet,turn,shout,search,distance,home,flap,check,race,lines,kitty:again,book,daisies,sketch,
  cover,
  rest:()=>blades(-104,26,.71)+blades(104,32,.78)+skate(0,0,sit('B','rest')),
  pebble:()=>ground(-89,0,birds('pebble'))+skate(64,-25,'',.9,-5)+blades(-167,0,.6)+blades(149,5,.51),
  crew,classroom,'04-turtle':()=>turtle('nose'),gear,guards:kit.guards,shoes:kit.shoes,
  lunch:()=>at(-154,-46,bag(0,0))+ground(-89,0,standing('B','lunch'))+
    ground(69,0,birds('lunch'))+blades(141,-1,.65),
  steady:()=>blades(-199,31)+blades(171,30,.81)+skate(-90,0,riding('K','steady'))+
    ground(96,32,standing('B','thumb'),.94)+heart(-4,-183,1.04),
  grass:earthworm,
  turtle:()=>grass()+at(-93,0,riding('B','low'))+at(94,-1,turtle('crouch')),
  turnip:()=>turtle('peek'),
  duck:()=>grass()+at(-88,1,standing('B','laugh'),0,.95)+marks(-2,-146,35,.74)+
    at(80,1,birds('low'))+marks(154,-121,43,.8)+at(-9,6,ant(),0,-.55,.55),
  push:()=>speed(-121,-16,.56)+skate(0,0,riding('B','push')),
  carve,
  paw:()=>field(-25,4,183,21)+blades(-181,6,.68)+blades(123,5,.71)+blades(-46,17,.54)+
    at(-80,0,standing('S','hurt'))+at(56,0,standing('B','hold')),
  measure:()=>field(-74,-2,218,17)+blades(-267,1,.73)+blades(-155,9,.59)+blades(130,4,.8)+
    leaf(93,2)+longKitty(),
  ready:()=>grass()+at(62,0,hugBoard())+at(-83,0,standing('B','wait')),
  sit:comfort, watch:park,
  jay:()=>shadow(-130,21,59)+at(-130,-25,birds('jay-call'))+marks(-30,-131,71,1.12,'#b28a9d')+
    speed(11,-13,.97)+skate(126,-12,'',1,-8)+blades(-211,27,.7)+blades(221,37,.72),
  shirts:()=>ground(0,0,birds('shirts'))+blades(91,-3,.71)+blades(-90,2,.6),
  coast:()=>speed(-99,-33,.78)+skate(0,0,riding('B','coast')),
  together:()=>field(-115,9,184,23)+blades(-32,14,.86)+daisy(-267,13,1.12,-7)+daisy(-229,18,.83,8)+
    skate(-113,-27,riding('B','together'),.9,3)+skate(101,0,riding('S','together')),
  parent:()=>ground(-96,-14,turtle('parent'),1.07)+blades(-229,-16)+blades(-47,36,.66)+
    skate(116,10,turtle('kid'),.92,-1)+marks(211,12,84,.74,'#b89991'),
  smile:()=>blades(-97,2,.74)+ground(-47,0,standing('B','beam'))+marks(-117,-157,-35,.88)+
    skate(106,-22,'',.72,-2)+blades(184,5,.61),
  water,chalk,
  ollie:()=>shadow(0,92,85,7)+at(0,0,board(0,0)+riding('B','ollie'),4)+marks(111,12,64,1),
  plan:()=>ground(0,0,birds('plan'))+blades(-79,-2,.77)+blades(88,3,.68),
  sunset
};
module.exports=scenes;

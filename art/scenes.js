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
  return group('crew-in-motion',
    skate(13,-15,riding('S','ride'),.89,-4)+at(-5,-239,birds('jay-fly'),-7,.78)+
    skate(199,0,turtle('ride'),.96)+skate(403,-20,birds('ride'),1,-3)+
    skate(-193,2,riding('K'),.99,2)+skate(-422,13,riding('B'),1.19,3)+
    speed(546,-38,.73));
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
const scenes={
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
    at(80,1,birds('low'))+marks(154,-121,43,.8),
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
  kitty:()=>l('M-233 2Q-222 31-156 42M-221 1Q-204 28-154 36','#ceb4be',2.3)+
    skate(-92,0,riding('K','carve'),1,5)+field(108,-2,87,15)+blades(188,-3,.94)+
    at(108,-4,standing('B','cheer'),0,.83)+marks(40,-83,-53,.65),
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

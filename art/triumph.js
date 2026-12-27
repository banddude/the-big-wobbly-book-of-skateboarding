'use strict';
// One cloud, one patch of scrub, and a pair of palms tie the three visits
// to the path together. All contours and the expressions are SVG geometry.
const {ink, u, p, f, l, e, at, group, wash, board, pad}=require('./gear');
const {blades, daisy, marks, bench}=require('./park');
const {body, standing}=require('./players');
const birds=require('./birds');

const defs=wash('tm-pavement',['#f1e7df','#e6d9d8','#daccd6'],'.2')+
  wash('tm-bank',['#f0eabc','#d6d89b','#b1c18f'])+
  wash('tm-hill',['#f5dfd1','#e6bdbe'])+
  wash('tm-palm',['#a7ba94','#739c8f'])+
  wash('tm-scrub',['#afc9a9','#8fb397'])+
  wash('tm-soil',['#ce9791','#916c71'])+
  wash('tm-frame',['#fecca6','#d89468','#996872'])+
  wash('tm-ant',['#d69384','#a4616d'])+
  wash('tm-lens',['#ffefd4','#fce7ca','#dfd5c7'],'.55');
function cloud(x,y,s=1) {
  return at(x,y,f('M-67-1Q-70-17-43-18C-36-41-9-39 0-26C10-27 18-22 20-12C36-15 46-10 48-4Q62-5 63 4C53 14-30 8-54 6Q-64 6-67-1','#f9d4cb')+
    f('M-56-7Q-48-10-33-10C-28-27-5-24 0-16Q-6-31-23-27Q-34-25-38-14Q-49-16-56-7','#ffe2d4'),0,s);
}
function palm(x,y,s=1,a=0){
  const art=f('M-12 102Q12 61-3 0L3 0Q21 58 0 108Z','#bd8d79')+
    l('M0 76L6 77M4 49L10 48M3 24L8 23','#f4c5a3',2)+
    f('M-9-1Q-7 22 5 21L12 0Z','#9a766f')+
    f('M0 0C-22-28-45-5-49 16Q-38 3-31 4L-33 0L-18 2L-19-1Z',u('tm-palm'))+
    f('M0-1Q-30-9-32 31L-24 24L-22 14L-21 20Q-14 14 0-1',u('tm-palm'))+
    f('M0-1Q-31-15-21-32Q-8-28-8-20L-6-26Q8-21 0-1',u('tm-scrub'))+
    f('M-3 0Q-3-21 29-35Q28-24 14-16L22-18Q15-8-3 0',u('tm-palm'))+
    f('M0 0C16-17 47-17 52 5L43-2L45 2L29-4L29-1Z',u('tm-scrub'))+
    f('M0 0Q30-11 36 28L26 19L26 14L23 17Q12 5 0 0',u('tm-palm'))+
    l('M0 0Q10-8 26-8M5 1Q19 4 24 10M-7-3Q-25-8-32-5','#d0dfb1',1.45);
  return at(x,y,art,a,s);
}
function brush(x,y,s=1,a=0){
  return at(x,y,f('M-41 3Q-38-13-23-9C-20-30 2-26 7-16Q21-25 24-10Q36-12 43 2Q9-4-41 3',u('tm-scrub'))+
    l('M-17-11Q-13-18-6-18M10-10Q12-13 17-12','#d7e1b9',2.2),a,s);
}
function joyRide(){
  // Both soles are on the deck plane. Both axles are under the arches.
  const kitty=body('K','sweep',{
    turn:1,m:'happy',angle:-13,face:[21,-135],chest:[3,-64,15],
    feet:[[[-51,0],[-39,-37],[-16,-33],0,-1],[[51,0],[64,-37],[21,-33],0,1]],
    tailAt:[-32,-39,9,1.14],
    arms:[[-24,-75,-56,-80,-83,-60],[30,-72,71,-72,99,-94]]
  });
  return group('kitty-sweeps-round',
    e(-2,34,94,8,'#c7b3bc')+e(-2,33,69,4,'#ad96a2')+
    board(0,0)+kitty);
}
function turn(){
  const horizon=cloud(38,56,.44)+cloud(357,70,.39)+
    f('M14 176Q57 148 116 151Q209 99 331 152C393 135 481 135 527 182Q293 214 14 176',u('tm-hill'))+
    f('M8 180Q66 155 156 168Q246 132 334 168Q419 131 521 175Q261 211 8 180','#d3c0c5')+
    palm(44,120,.52,-9)+palm(21,131,.42,-4)+palm(514,127,.43,10)+
    brush(63,178,1.24)+brush(295,169,1.61)+brush(465,182,1.72);
  const green=f('M8 180Q80 164 173 174C286 180 466 144 531 186Q547 206 517 239C443 290 239 260 190 226Q52 192 8 180',u('tm-bank'))+
    blades(480,214,.84)+blades(457,231,.58)+blades(395,234,.46)+blades(369,222,.63)+
    daisy(500,221,.72,14)+daisy(518,209,.58,-2);
  const spectators=group('cheering-section',
    e(439,212,50,6,'#acb580')+e(108,185,30,4,'#b5bb88')+
    at(440,210,standing('B','cheer'),0,.78)+
    marks(382,124,-57,.81)+
    at(119,93,birds('jay-fly'),-8,-.55,.55)+marks(173,41,50,.66,'#9d8ca8'));
  const path=f('M109 185C-96 214 4 396 354 352Q540 332 543 274Q543 248 506 240C438 249 259 232 238 211Q216 191 256 183C207 178 154 180 109 185',u('tm-pavement'))+
    l('M454 242Q468 244 502 240M19 222Q40 199 89 191','#c2acad',2.45)+
    f('M72 207C-32 254 82 320 239 324C53 299 5 255 72 207','#fff2dc')+
    l('M49 209C-55 277 117 347 268 341M39 221Q22 235 27 251M303 337Q386 333 426 321','#fff9ed',3.6)+
    l('M31 270Q41 295 119 316M111 215Q79 246 120 264M313 346Q368 342 395 337','#c199aa',2)+
    f('M46 297C19 307 54 354 149 355Q235 362 305 350Q120 350 46 297',u('tm-bank'))+
    blades(90,343,.82)+blades(138,353,.6)+daisy(55,331,.92,-17);
  return group('kitty-turn',horizon+green+path+spectators+
    at(210,272,joyRide(),8,1.25)+marks(343,274,88,.83,'#d59091'));
}
function shout(){
  const vista=cloud(495,52,.72)+
    f('M30 183C36 158 108 128 177 146Q227 149 271 137C397 92 521 157 540 202Q401 204 35 190',u('tm-hill'))+
    f('M51 183Q105 151 192 161Q334 126 401 155Q490 139 524 188Z','#cdbac0')+
    palm(34,125,.43,-12)+palm(488,119,.56,4)+brush(64,178,1.12)+brush(183,178,1)+brush(319,171,1.32)+brush(452,180,1.56)+
    f('M17 197Q38 163 224 173Q300 176 378 168Q519 155 545 199Q489 214 405 218Q-15 280 17 197',u('tm-bank'))+
    blades(177,210,.64)+blades(206,193,.83)+blades(36,208,.68)+daisy(27,213,.66,-6);
  const audience=group('on-the-sidelines',e(97,205,69,6,'#a9b584')+
    at(97,182,bench(0,0,95,true),0,.59)+at(96,178,birds('class'),1,.65));
  const path=f('M31 222C100 209 284 187 538 195Q561 208 550 244C544 331 253 314 159 315C12 320-37 264 31 222',u('tm-pavement'))+
    l('M39 225Q141 203 229 203M263 201L307 198','#fff0dd',2.3)+
    f('M36 270Q15 279 53 301C105 330 271 328 332 303Q92 325 36 270',u('tm-bank'))+
    blades(97,309,.76)+daisy(56,300,.72,-9)+blades(184,317,.65);
  const movement=group('rolling-away',
    l('M99 251L278 269M43 256L208 272M133 279L321 294','#fffcf0',5)+
    l('M149 260L250 268M86 264L163 271M209 282L291 289','#bb93a2',2.65)+
    at(381,233,e(0,35,75,6,'#c3b1bc')+e(0,34,62,3,'#ad96a2')+board(0,0,0,1,true),4.9,1.46));
  const call=group('jay-sounds-the-alarm',e(249,205,60,6,'#cfc2c3')+
    at(275,168,birds('jay-call'),-5,1.16)+
    l('M365 35L400 12M370 49L419 43M371 64L403 70','#dc7f83',6)+
    l('M375 39L413 24M373 56L413 57','#f4b1a4',2.7));
  return group('loose-board',vista+path+audience+call+movement);
}

function inspector(){
  // Helmet in profile. The beak, a wisp of brow and the lens converge on
  // the stone instead of making the magnifying glass read as a third eye.
  const face=group('duck-chin-down',
    p('M-49 0C-37-40 48-39 54-5Q71 24 38 44C-8 61-53 33-49 0Z',u('bi-down'))+
    p('M-36 15Q-22 7-9 16Q-12 32 29 46Q3 54-22 38Q-39 30-36 15Z',u('bi-strap'),ink,2.5)+
    l('M-25 24Q-13 38 20 46','#aa969e',1.9)+
    p('M-26 30L-18 24L-4 37L-12 44Q-24 40-26 30Z',u('bi-rubber'),ink,2.1)+
    l('M-21 30L-11 39','#d1bec0',1.5)+
    f('M-5 15Q7-22 49-6Q22-9 5 11Q-1 21-5 15','#f1be7c')+
    e(25,23,10,7.5,u('bi-cheek'))+
    l('M20 24L21 22M24 24L25 22','#ffdfc7',1.5)+
    p('M50 12Q55 10 72 12Q80 22 61 26Q49 27 50 12Z',u('bi-beak'),ink,2.6)+
    l('M52 19Q64 22 73 16',ink,2)+
    p('M51 8Q55 5 62 7L78 8Q86 12 72 17Q59 21 51 17Z',u('bi-beak'),ink,2.8)+
    l('M57 10L68 11','#ffe6bc',1.7)+e(57,13,1.5,.9,'#c46e53')+
    p('M-65-1C-62-44-22-63 14-57C46-53 62-29 58-8Q58-4 54-5C25-14 6 2 3 15Q-2 41-40 31Q-64 26-65-1Z',u('bi-helmet'))+
    f('M-63 2C-62-40-26-60 11-56Q30-52 41-41C16-60-52-54-63 2','#fff5df')+
    f('M-56 19C-38 34-10 30-4 11Q11-18 56-12L54-7C26-15 4 6 2 18Q-4 35-35 31Q-47 30-56 19','#df8869')+
    l('M-53-11Q-49-22-40-28','#fff3ce',2)+e(-36,-31,1.5,1.4,'#ffe5ca')+
    at(-15,-33,vent(),-22)+at(21,-33,vent(),23,.94)+at(-35,11,vent(),-20,.83,1.04)+
    l('M32 1Q37 3 43 1',ink,2.5)+
    e(39,15,6.7,8.4,u('bi-pupil'),ink,1.1)+e(37,11,1.72,1.75,'#fff5ee')+
    l('M41 20l2-2','#b98d83',1.1));
  const prone=group('duck-on-his-tummy',
    p('M-6-30C-14-48-25-53-39-50Q-56-47-61-35C-77-25-88-29-100-42C-106-46-116-39-105-29Q-116-28-108-20Q-108-9-78-4Q-27 2-4-5Q12-10-6-30Z',u('bi-down'))+
    f('M-105-23Q-94-10-64-13Q-33-15-5-27Q11-7-15-5Q-90-2-105-23','#f2bf7b')+
    l('M-105-29L-94-24M-108-20L-98-18',ink,1.6)+
    l('M-103-38Q-96-30-92-31','#fff7dc',1.6)+
    p('M-52-32C-77-22-46-3 8-6L16-29L-27-47',u('bi-flight'),ink,2.8)+
    pad(-33,-17,-10,.75)+
    p('M-25-27C-18-29-9-24 0-24L30-22Q41-15 29-5L-19-3Q-27-6-25-27Z',u('bi-flight'),ink,2.7)+
    p('M4-26Q13-28 20-20L17-3Q14 2 1-3Q-3-17 4-26Z',u('bi-strap'),ink,2.5)+
    l('M5-21Q4-14 5-7','#beb0b4',2.2)+
    p('M21-17L74-35Q79-35 78-29L74-27L22-10Q16-12 21-17Z',u('tm-soil'),ink,2.3)+
    l('M46-23L62-29','#f2c4a1',1.7)+
    p('M19-17Q27-23 37-26Q48-29 44-19Q54-17 43-10C36-5 27-2 19-4',u('bi-flight'),ink,2.7)+
    l('M44-19L38-16',ink,1.6)+l('M26-18Q34-24 39-23','#fff8d7',1.7));
  return prone+at(-17,-78,face,20);
}
function vent(){
  return e(0,0,5,4.5,u('bi-pupil'),ink,.7)+l('M-3-1Q-1-4 3-2','#a47978',1.1);
}
function glass(){
  return group('magnifying-glass',
    e(0,0,29,29,u('tm-frame'),ink,2.75)+
    e(0,0,23,23,u('tm-lens'),ink,2.5)+
    l('M-18-18Q-12-25 0-26M21 13l3-8','#fff5de',1.5)+
    l('M-17-6Q-15-14-6-17M11 14Q13 14 16 8','#fffdf0',3.2)+
    e(-1,-18,1.9,1.65,'#fffaf1'));
}
function ant(){
  const body=u('tm-ant');
  return group('pebble-inspector',
    l('M-3-9L-11-1L-15-1M3-8L1 0M7-9L14-1L17-1M2-13L-3-5L-8-3M10-13L18-5L22-5M4-14L14-7',ink,1.45)+
    e(15,-13,8.5,6.8,body,ink,1.6)+e(2,-11,5.7,5.7,body,ink,1.5)+
    e(-6,-16,9.8,9.8,body,ink,1.7)+
    l('M-14-22Q-16-31-22-28M-6-26Q-8-33-3-34',ink,1.5)+
    e(-22,-28,1.85,1.85,ink)+e(-3,-34,1.9,1.9,ink)+
    e(-11,-17,1.8,2.3,ink)+e(-5,-17,2,2.5,ink)+
    e(-5.6,-18,.75,.75,'#ffefd7')+l('M-10-13Q-8-11-6-13',ink,1.1)+
    l('M11-16Q15-19 18-16M-10-22L-8-23','#ffd4bd',1.6));
}
function search(){
  const pavement=f('M-132-13Q-129-29-85-37C-3-40 133-45 173-35Q201-26 184-5C157 26-53 24-119 3Q-139-3-132-13Z',u('tm-pavement'))+
    f('M-125-17Q-135-30-109-35Q-94-45-68-35L-60-20Q-99-21-125-17Z',u('tm-bank'))+
    f('M88-45Q155-63 171-51Q199-44 181-30Q154-37 88-35',u('tm-bank'))+
    blades(-123,-23,.65)+blades(172,-41,.58)+daisy(156,-43,.78,8)+daisy(139,-48,.48,-12)+
    e(-32,-3,81,7,'#c2adb1')+e(107,2,24,4,'#c5afb0')+e(147,-2,23,2,'#b79d9c');
  const stone=group('very-important-pebble',
    p('M85-3Q87-12 96-14Q108-18 113-5Q116 4 98 4Q83 4 85-3Z',u('bi-stone'),ink,2.45)+
    f('M87-2Q103 2 110-7C116 2 102 5 87 0','#958589')+
    l('M90-7Q94-12 100-12','#fff0de',1.8)+e(99,-7,1.3,1.3,'#957e85')+
    e(104,-8,.8,.8,'#8a727a')+e(106,-6,1.2,1,'#806973'));
  return group('the-investigation',pavement+inspector()+at(85,-35,glass(),32,.71,1.02)+
    at(9,1,stone)+at(147,0,ant())+marks(116,-26,1,.36,'#de9390'));
}
module.exports={defs,search,turn,shout,ant};

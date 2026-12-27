'use strict';
const {ink,u,p,f,l,e,at,group,wash,board}=require('./gear');
const {body,riding}=require('./players');
const {blades,daisy}=require('./park');

// The same park in late afternoon and at sundown. The ground, wisps and hills
// all have their own edges, leaving the book's paper to do the work of the sky.
const defs=wash('en-distant',['#eed9d9','#ebcfd2','#d7c3d0'])+
  wash('en-day',['#d7dcb6','#c4cda3','#adb78f'])+
  wash('en-soft',['#fff6e1','#ecd4b7','#dfb898'])+
  wash('en-leaf',['#f3dba7','#d7ce96','#afba80'])+
  wash('en-russet',['#ffe0a6','#f4b891','#d89185'])+
  wash('en-cloud',['#fcebd0','#fad6bc','#f3c3ba'])+
  wash('en-sun',['#ffe5a1','#fec17d','#f39580'])+
  wash('en-grass',['#f2e8bb','#dbd39b','#c6bf8b'])+
  wash('en-path',['#e5dad9','#f1e5dc','#ece0dd'])+
  wash('en-slope',['#e3bcc2','#ded0d0','#f7e0c8'],'.72')+
  wash('en-paper',['#f8dcb9','#fff9eb','#fffef6','#fff5e5','#ebc89e'],'1','0')+
  wash('en-spine',['#9fc8bc','#498c86','#3c6f68'])+
  wash('en-rock',['#c3baba','#827d83','#67636e','#534f5c'],'.33');

// The little stone from Duck's first appearance, lit from the upper left.
function paperweight(){
  return group('ducks-important-rock',
    e(2,7,15,4,'#dfc6af')+e(1,6.5,12,3.1,'#bb9b8a')+
    p('M-13 2C-14-6-6-9 0-10C8-12 14-6 12 2Q4 11-8 8Q-12 7-13 2Z',u('en-rock'),ink,2.05)+
    f('M-12 1Q-8-10 4-8Q-5-6-6-3Z','#e0d2cd')+
    f('M-3 1Q5 2 11-4Q11 5 0 5L-8 6Z','#584f5c')+
    e(3,-4,1.5,1.2,'#5f555f')+e(7,-3,.8,.8,'#504955')+e(-5,0,1,1,'#514757')+
    l('M-7-5Q-4-7-1-7.5','#fff4e2',1.25)+l('M2-2.5l1.5.2','#b4a5a6',.9));
}

// Open square book, foreshortened on the grass. The little drawings on
// its pages are scaled instances of the actual board and Bunny art.
function book(){
  const lower=p('M-130-36L-16-34Q-4-30 8-35L120-38L146 39Q148 45 143 48L14 55Q1 64-14 55L-148 47Q-152 46-150 39Z',u('en-spine'),ink,3.2)+
    l('M-144 42L-14 49Q2 57 15 49L138 43','#c9e8d5',2.1)+
    p('M-128-39L119-43L140 27L138 41L9 48Q1 54-12 48L-141 41L-143 29Z',u('en-soft'),ink,2.6)+
    l('M-137 34Q-60 33-15 43M16 44Q90 35 135 36','#c59a84',1.55)+
    l('M-136 38Q-76 37-32 43M23 41Q92 31 132 32','#fff7df',1.6)+
    p('M-39-15Q-55 40-64 63L-72 55L-87 57L-69-10Z','#d26d57','#945a59',1.7)+
    l('M-69 34L-74 49','#f89974',2);
  const paper=p('M-143 30L-125-43C-89-53-30-55-4-38C27-57 91-49 119-43L140 29Q66 22 0 47Q-61 24-143 30Z',u('en-paper'),ink,3.1)+
    f('M-119-41Q-42-60-4-37L-.2 43Q-24 31-53 28Q-31 22-29 4Q-26-28-58-37Q-88-42-119-41','#eed8b9')+
    l('M-4-37Q-2-7 0 46','#b38572',2.3)+
    l('M-2-33Q6-39 31-42M-6-32Q-29-45-58-45M-133 22Q-85 19-47 27','#fffef9',3.1)+
    p('M107-45Q121-37 123-29Q116-35 110-33Z','#f2dcb7','#bb927a',1.55);
  const pageA=group('board-page',
    l('M-82-32Q-67-34-48-32','#c45945',4.2)+
    l('M-88-22Q-75-24-36-21','#286a64',5.6)+
    at(-75,2,board(0,0,0,1,true),4,.47,.41)+
    l('M-101 21Q-76 21-52 24','#bb9584',1.5));
  const pageB=group('bunny-page',
    at(64,17,board(0,0)+riding('B','ride'),-5,.299,.223)+
    l('M38 31L84 25','#286a64',2.6)+
    l('M98 2l11-3M100 7l7-.5','#db8374',1.6));
  return group('open-book',lower+paper+pageA+pageB+at(-105,-30,paperweight(),-6,1.21));
}
function wisp(x,y,s=1){
  return at(x,y,f('M-76 4Q-82-9-53-9C-55-23-35-29-18-24Q-6-46 25-34Q39-30 41-18Q58-23 64-10Q86-10 85 0C65 11-61 13-76 4Z',u('en-cloud'))+
    l('M-40-18Q-30-22-17-18M-9-27Q7-38 22-28','#fff3da',2.1),0,s);
}
function tree(x,y,s=1,summer=true,flip=false){
  const color=summer?u('en-leaf'):u('en-russet');
  const leaves=summer?'#91a475':'#d58d78';
  return at(x,y,group('park-tree',
    f('M-6-22C-53-16-64-65-46-81Q-51-108-23-120Q-9-139 13-128C25-125 37-112 34-96Q51-88 47-65C66-30 25-13-6-22Z',color)+
    l('M-42-90Q-39-109-23-111M-13-121Q-1-128 14-120','#ffebbc',4)+
    f('M-51-66Q-48-45-27-50Q-8-39-3-55Q13-49 16-64Q36-53 46-76Q50-64 48-62C65-21 13-14-6-22C-31-17-55-38-51-66Z',leaves)+
    f('M-23-81Q-38-85-36-99Q-22-94-23-81M18-89Q19-102 33-102Q30-87 18-89M-5-95Q-15-100-13-115Q-1-111-5-95',leaves)+
    p('M-6 1Q-1-37-4-55L-5-91L3-79Q2-33 7 1Z','#ab816e','#a07b6c',1.4)+
    l('M-1-41Q-23-51-28-69M1-60Q17-66 23-82M16-68L34-64','#a07b6c',4)+
    l('M-1-39L-2-9','#d49c7e',1.8)),0,flip?-s:s,s);
}
function scattering(x,y,s=1){
  return at(x,y,
    f('M-22 0Q-36-7-35-18Q-19-13-22 0M5-3Q5-18 24-26Q23-9 5-3M12 0Q25-11 32-9Q29-1 12 0','#a3a86c')+
    l('M-13-4L-19-24M-8-7L-6-19M-1-4L5-12','#8b9665',2.8)+
    l('M-29-12L-24-5M17-19L7-6','#e4dda1',1.6)+
    e(43,-1,3.3,1.8,'#b7bb82')+e(52,1,2.1,1.5,'#b7bb82'),0,s);
}
function breeze(x,y,angle,s=1){
  return at(x,y,
    f('M-9 0Q-1-11 12-4Q2 8-9 0Z','#e2a781')+
    l('M-10 1L4-2','#bf8b71',1.15),angle,s);
}
function ride(x,y,art,angle,size){
  const shade=f('M-129 40Q-117 28-31 26Q43 25 85 30C107 45-59 42-129 40Z','#cbb7b8')+
    e(-1,32,65,5.7,'#bba4a9');
  return at(x,y,shade+board(0,0)+art,angle,size);
}
function distance(){
  const skyline=wisp(254,73,.85)+wisp(149,95,.42)+wisp(620,113,.63)+
    f('M55 210C23 196 87 159 142 156C231 106 281 129 328 142Q401 120 484 152Q601 125 655 201Q432 244 235 218Z',u('en-distant'))+
    f('M19 225Q105 144 206 187Q309 120 393 184Q489 199 585 158Q643 154 669 227Z','#d8d7c0')+
    tree(104,219,1.08)+tree(172,217,.72,true,true)+tree(616,221,.59);
  const lawn=f('M14 245Q-4 219 36 211Q61 192 117 214Q200 182 286 210C367 201 494 195 558 208Q657 174 666 221Q704 234 671 258L536 308L119 304Z',u('en-day'))+
    blades(132,223,.72)+blades(218,211,.8)+blades(564,226,.68)+blades(623,215,.81)+
    l('M60 228Q90 224 122 225M184 218L205 216M396 222L454 224M583 231L647 227','#e2e0b3',2.7);
  const path=f('M25 230C220 236 415 220 668 230Q710 241 673 278Q677 307 620 307Q368 336 141 318Q35 302 30 279Q6 274 25 230Z',u('en-path'))+
    l('M54 240L220 237M603 239L648 237M559 269L625 267M117 280L160 278','#fff8e9',2.6)+
    l('M179 257L267 254M303 269L335 268M589 273L597 272M604 272L621 271','#cfbdbd',2.2);
  const near=f('M23 324Q12 302 76 299Q184 273 339 300Q439 320 618 307C583 337 465 370 334 369Q222 400 114 370Q53 380 54 346Q30 345 23 324Z',u('en-grass'))+
    e(205,351,143,20,'#aea971')+scattering(66,306,.72)+blades(121,370,.8)+
    at(206,327,book(),-4,.91)+blades(355,319,.88)+scattering(409,350,.91)+blades(516,328,.76);
  const play=body('B','past-the-book',{turn:1,angle:-7,ears:-27,face:[12,-136],chest:[2,-69,7],width:44,knees:40,bend:8,tailAt:[-39,-49,0,.95],
    arms:[[-28,-79,-57,-82,-78,-91],[26,-76,60,-63,83,-68]]});
  return group('one-book-length',skyline+lawn+path+
    l('M281 246Q328 242 362 242M306 236Q352 233 388 233','#d58e8d',3)+
    breeze(303,189,-15,.89)+breeze(264,215,24,.55)+
    ride(484,248,play,-2,1.025)+near);
}
function home(){
  const sky=e(146,87,94,94,u('en-sun'))+wisp(85,128,.86)+wisp(177,79,.69)+wisp(457,60,.72)+wisp(730,88,.50)+
    l('M101 106L181 108M145 95H203M462 77H490M703 104H726','#ffe1b4',2.7)+
    f('M20 211C13 193 101 154 165 185Q254 106 380 161Q456 177 568 143Q659 139 753 196C779 227 707 245 692 249L78 232Z',u('en-distant'))+
    f('M42 228C-7 218 112 174 195 202Q319 154 405 201C466 201 602 133 749 210Q759 226 725 266L117 252Z','#c9b7c6')+
    tree(55,226,.67,false,true)+tree(105,228,.42)+tree(741,265,.81,false)+tree(693,268,.48,true,true);
  const meadow=f('M17 239Q21 214 61 218Q103 202 160 219Q236 209 410 231Q556 238 663 247Q754 228 773 279L781 319L207 351Q-11 294 17 239Z',u('en-grass'))+
    blades(58,231,.65)+blades(100,224,.58)+blades(146,226,.62)+scattering(705,268,.62);
  const path=f('M11 249Q144 212 340 251C546 290 651 315 764 282C801 271 821 311 769 360C708 426 484 420 272 336Q178 285 17 275Q1 271 11 249Z',u('en-slope'))+
    l('M33 248Q86 234 129 237M313 316C382 346 422 355 470 360M680 386L705 383M714 381L744 370','#fff2de',3.8)+
    l('M37 256L64 251M100 245L166 249M341 288L431 307M686 322Q737 323 758 316','#cbacab',1.9);
  const near=f('M21 280C151 267 264 319 355 361Q493 423 706 400Q636 437 425 408Q192 433 100 382C18 343-6 296 21 280Z',u('en-grass'))+
    f('M27 307C96 320 124 310 206 342C311 390 377 399 428 401Q269 427 123 385Q63 369 27 307Z','#c4be87')+
    e(102,335,46,6,'#a4a972')+e(250,377,41,7,'#a4a972')+
    blades(43,311,.93)+blades(120,374,.92)+blades(218,389,.85)+blades(375,401,.8)+
    scattering(176,351,1.15)+scattering(336,382,.69)+scattering(512,414,.51)+
    daisy(104,336,1.58,8)+daisy(252,378,1.55,-9);
  const bunny=body('B','here-we-go',{turn:1,m:'happy',face:[5,-140],angle:-10,ears:-13,chest:[0,-71,-1],
    width:41,knees:42,bend:5,tailAt:[-41,-45,0,1],
    arms:[[-23,-73,-63,-80,-79,-89],[23,-74,66,-80,77,-108]]});
  const squirrel=body('S','leading',{turn:1,m:'grin',face:[18,-129],angle:-9,chest:[3,-62,14],
    feet:[[[-42,0],[-30,-36],[-21,-33],0,-1],[[44,0],[52,-40],[16,-36],0,1]],
    tailAt:[-41,-54,-5,1.03],arms:[[-23,-74,-57,-68,-83,-77],[31,-73,74,-60,97,-91]]});
  return group('where-we-sat',sky+meadow+path+
    l('M96 245Q149 239 182 249M141 234L185 237M355 302Q402 317 461 322M398 303L438 312','#d78a88',3)+
    breeze(140,198,-23,.61)+breeze(98,178,21,.92)+breeze(412,270,4,.76)+
    ride(278,246,bunny,5,.90)+ride(591,326,squirrel,2,1.38)+near);
}
module.exports={distance,home,book,tree,defs};

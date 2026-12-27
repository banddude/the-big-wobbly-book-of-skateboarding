'use strict';
// Small stories between chapters, drawn on the same cream paper.
const {at,board,e,f,group,ink,l,p,pad,u,wash}=require('./gear');
const {body,standing}=require('./players');
const {bench,blades,daisy,field,leaf,marks,shadow,worm}=require('./park');
const birds=require('./birds');
const turtle=require('./turtle');
const ending=require('./ending');
const defs=wash('vi-wheat',['#ffe2ae','#f5c49e','#e59781'])+
  wash('vi-mint',['#d9e7b3','#abd1a1','#6aa08b'])+
  wash('vi-lead',['#c4afb5','#887c84','#645767'])+
  wash('vi-sand',['#f7eee3','#f1e2dc','#d9c5c6']);
function flap(){
  const flapping=body('S','flapping',{
    m:'grin',turn:1,angle:-7,face:[1,-140],chest:[0,-68,-3],
    width:32,arms:[[-24,-79,-103,-116,-55,-63],[25,-77,103,-112,53,-62]]});
  return field(-26,0,229,28)+blades(-207,5)+blades(-16,20,.7)+blades(176,3,.82)+
    at(-89,0,flapping)+pad(-68-89,-86,32,.68)+pad(-22,-85,-17,.68)+
    l('M-176-91Q-183-85-181-75M-184-94Q-193-85-191-79M0-94Q6-89 5-82M7-99Q17-90 14-82','#c28e8d',2.7)+
    shadow(98,-1,56,6)+at(108,-54,birds('jay-fly'),-4,.86)+marks(215,-139,59,.73,'#aa87a0');
}
function littleHelmet(){
  return group('worm-helmet',p('M-23 4Q-21-19 3-18Q22-17 24 3Q1-3-23 4Z',u('vi-mint'),ink,2.7)+
    l('M-18-3Q-12-14-3-14','#fff7d8',2.4)+e(6,-10,2,2.7,ink)+e(14,-8,1.8,2.4,ink)+
    l('M-14 5Q-9 28 10 20',ink,3.1)+l('M-12 8L-10 14','#d6c7bb',1.3));
}
function check(){
  return field(0,4,213,28)+at(-128,-33,board(0,0,0,.69,true),-4)+
    at(-11,7,standing('B','beam'),0,.88)+blades(-184,-4)+blades(182,10,.75)+
    at(112,8,worm(0,0)+at(15,-49,littleHelmet(),7),0,1.08)+marks(164,-78,18,.83);
}
function snail(){
  // Wave the flag from the grass outside the skate path.
  let flag=p('M0-39Q15-44 27-40Q37-37 49-42L49-14C33-7 17-18 0-10Z','#fff7de',ink,2.9);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)if((i+j)%2===0){
    const wave=[0,-2,0,1,-2],a=-39+9*j+wave[i],b=-39+9*j+wave[i+1];
    flag+=f(`M${i*12} ${a}l12 ${b-a}v9l-12 ${a-b}Z`,ink);
  }
  const stalks=[0,1].map(i=>at(i*14,0,
    l('M0 0Q-2-13 2-23',ink,6)+l('M0 0Q-2-13 2-23','#bfd6a0',2.6)+
    e(3,-23,6,7,'#f8efdd',ink,2.5)+e(5,-24,2.75,3.8,ink)+e(4,-26,.9,1,'white'),i?18:-12)).join('');
  return group('snail',shadow(0,0,65,8)+
    p('M-63-4Q-36-10-17-23H10Q23-23 20-43Q24-61 42-57Q64-55 59-36Q57-27 45-23C40 6 10 3-22 1Q-56 1-63-4Z',u('vi-mint'))+
    l('M-38-3Q-10 0 13-4Q29-6 33-16','#90ac7e',2)+at(31,-56,stalks)+
    e(33,-42,5.5,3.3,'#f4b593')+l('M44-41Q48-35 53-42',ink,2.4)+
    p('M-40-14C-66-36-45-77-7-72C36-65 29-14 4-10Q-23-4-40-14Z',u('vi-wheat'))+
    l('M-23-11C-49-29-31-64-9-56C14-48 3-24-9-29Q-21-34-12-43','#a9685c',3.4)+
    l('M-44-44Q-39-65-15-67M-45-37l.5 5','#fff3cd',3)+
    at(14,-15,l('M0 5V-100',ink,5)+l('M0 5V-100','#e8bd86',2)+e(0,-102,4,4,u('vi-wheat'),ink,2)+at(0,-56,flag),-23));
}
function race(){
  return field(0,-55,268,72)+at(-165,-69,ending.tree(0,0,.73))+
    f('M-264-54Q-121-96 120-93C274-92 335 3 188 10Q30-1-38 13C-203 42-293-8-264-54',u('vi-sand'))+
    field(-128,19,134,42)+blades(-223,22)+blades(-45,21,.7)+at(-135,21,snail(),0,1.08)+
    l('M-27-13Q12-20 44-16M-17-5Q26-10 64-7','#fff9ec',4.2)+
    shadow(119,-9,95)+at(122,-43,board(0,0)+at(0,0,turtle('kid'),0,-1,1),0,1.04)+
    blades(205,-83,.8)+blades(-54,-85,.91);
}
function lines(){
  const fence=p('M-216 2L-160-55L-92-65L-121-10L-182 17Z',u('g-metal'),ink,2.7)+
    p('M-216 2V16L-182 34V17Z','#998690',ink,2.6)+p('M-182 17V34L-120 4L-91-65Q-106-21-182 17Z','#ad98a0',ink,2.6)+
    l('M-160-55L-92-65','#756476',6.4)+l('M-160-56L-93-66','#f8ede3',2);
  const bar=p('M-69-10L32-35L57-23L-41 3Z','#f8e4c5',ink,2.2)+
    p('M-41 3L57-23V-1L-41 26L-69 12V-10Z',u('pk-wood'),ink,2.2)+
    l('M-41 3V25',ink,1.8)+l('M-36 2L53-22','#fff5da',3);
  const line='M-165 3C-70 82 72 71 120 12Q164-24 96-47C34-69-10-44-73-48';
  const arch=at(166,-39,fence,177,.53,.65);
  return group('follow-the-line',field(0,-9,293,107)+at(-205,-44,ending.tree(0,0,.65))+
    p('M-258-22Q-176-83 3-84Q192-91 261-39C278 64 150 86 14 85Q-224 96-258-22Z',u('vi-sand'),'#c6aba7',2.3)+
    fence+bar+arch+e(-165,3,9,9,'#29776e')+e(-165,3,3.8,3.8,'#ffefd9')+
    p(line,'none','#29776e',5.6,'stroke-dasharray="10 11"')+
    p('M-75-48L-52-60L-56-47L-53-36Z','#29776e','#29776e',1.8)+
    blades(-201,75)+blades(211,-78)+at(216,107,bench(0,0,80)+at(-37,3,birds('class'),0,.55)+at(32,-1,turtle('class'),0,.54),5,.73)+
    blades(98,106)+daisy(-217,39,.8,-16));
}
function again(){
  return field(-15,-18,257,41)+blades(178,-33,.79)+blades(-196,-36,.74)+
    f('M-259-12Q-66-48 200-21Q296-13 240 21Q-79 60-249 19Z',u('vi-sand'))+
    l('M-59-18L-71-9L-62-3L-73 7L-69 14L-86 31M-71-9L-90-10L-96-15','#ae989d',2.2)+
    leaf(140,-20)+l('M174-41Q189-49 202-43M174-49L183-53','#d7ac97',2.4)+
    shadow(-174,19,68)+at(-171,-7,board(0,0)+body('K','trying-again',{
      m:'focused',angle:-6,turn:1,face:[12,-136],chest:[2,-65,7],width:44,knees:39,bend:5,
      arms:[[-27,-70,-61,-65,-72,-55],[25,-71,54,-70,74,-76]]}),0,.81);
}
function book(){
  return field(0,27,236,60)+blades(-196,14)+blades(205,46)+blades(66,75)+
    shadow(-35,42,127,14)+at(-34,11,ending.book(),-4,1.01)+
    at(139,-4,birds('stand'),-8,.8)+
    l('M-196-12Q-134-12-150-43Q-161-62-173-43Q-185-17-112-48M-171-64Q-150-58-134-67','#b9bcc5',3.4);
}
function daisies(){
  return group('where-we-sat',field(0,8,215,51)+at(-111,14,daisy(0,0),8,1.68)+
    at(103,27,daisy(0,0),-8,1.72)+blades(-19,36,.86)+blades(-174,9)+blades(181,13)+
    l('M-90 2Q-83 12-72 9M-65 5l4 4M-56 5q11 9 21 5M-10-3l-4 6M-2-4Q6 5 18 0M34 7Q44 13 50 8M56 5L61 9','#a6ad73',2.4)+
    l('M-154-24q18 3 28-6M122-12q16 2 19-5M-82 31l-3-5M-75 32l1-6','#f3eca8',3));
}
function sketch(){
  return shadow(0,5,137,7)+at(-71,-15,worm(0,0),-3,.95)+
    at(0,-8,p('M-132-10H87L128 0L87 10H-132Z',u('vi-wheat'),ink,3.2)+
      p('M-99-10L88-10Q79-5 86 0Q80 6 88 10H-99Z','#eab858',ink,2.3)+
      l('M-96-5H79','#fff0bc',3.2)+l('M-96 5H79','#c38445',2.6)+
      p('M-139-10H-120V10H-137Q-148 9-145 0Q-146-10-139-10Z',u('g-rose'),ink,2.9)+
      p('M-120-11H-98V11H-120Z',u('g-metal'),ink,2.5)+l('M-115-10V10M-103-10V10','#75616c',1.4)+
      p('M111-4L129 0L111 4Z',ink,ink,2),3);
}
module.exports={defs,flap,check,race,lines,again,book,daisies,sketch};

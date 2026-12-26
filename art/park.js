'use strict';
const {ink,u,p,f,l,e,at,group,wash}=require('./gear');
const defs=wash('pk-grass',['#e4e3c2','#d1d2a3','#c9c990'])+
  wash('pk-dirt',['#d0a98a','#ae8475'])+wash('pk-leaf',['#fcd199','#e3986b'])+
  wash('pk-wood',['#ffdfbf','#eac09c','#cb977c'])+
  wash('pk-pave',['#e7dbd7','#d4c3cd'])+wash('pk-chalk',['#879876','#61785f'])+
  wash('pk-worm',['#ffdbd4','#e9979f','#c67786'])+
  wash('pk-sun',['#ffdf9e','#ffba88']);
function shadow(x,y,w,h=7){
  return group('shade',e(x,y,w,h,'#e6dce0')+e(x+2,y-1,.8*w,h*.74,'#d6c9d0'));
}
function blades(x,y,s=1){
  return at(x,y,l('M-10-1l-5-5M-4-2q-2-6-1-10M4-2q2-6 7-8','#acb17e',3.3)+
    e(15,-2,1.7,1.3,'#c5c597'),0,s);
}
function field(x,y,w,h){
  return at(x,y,
    f('M-100 2C-96-55-65-80-45-78C-28-100-6-92 4-89C37-100 87-66 95-26C109 16 91 64 62 72Q34 99 8 93C-15 100-47 81-64 76Q-102 51-100 2Z',u('pk-grass'))+
    f('M-95 8Q-71-30-52-15Q-21-33 8-22Q53-47 94 3C65 80-65 80-95 8','#c6c799'),0,w/100,h/100);
}
function daisy(x,y,s=1,angle=0){
  let petals='';
  for(let i=0;i<6;i++)petals+=at(0,-23,
    p('M-3-1Q-8-9-4-13C4-19 9-10 4-2Z','#fffef7','#bb997e',1.15),i*60);
  return at(x,y,l('M2-1Q-1-10 0-23','#858954',2.8)+
    p('M0-3Q-13-4-13-13Q-5-13 0-3M2-4Q6-17 15-15Q14-7 2-4Z','#adba77','#80844f',1.5)+
    petals+e(0,-23,5.5,5,'#f6ba62','#ac7958',1.4)+e(-1,-25,2,1.35,'#fff3be'),angle,s);
}
function rock(x,y){
  return at(x,y,p('M-10 0Q-6-12 1-10Q9-8 11-3Q14 2 6 3Q-9 4-10 0Z','#ae9a99',ink,1.9)+
    l('M-5-4Q-1-9 3-7','#eee2db',1.65)+e(5,-2,1.7,1.15,'#796e73'));
}
function leaf(x,y){
  return at(x,y,p('M-19-5C-2-3 1-24 19-13Q21-6 12 0Q-1 9-19-5Z',u('pk-leaf'),'#9d715d',2.1)+
    l('M-16-4Q6-4 25-19M3-8l-4-4M9-10l1 6','#966754',1.4)+
    l('M-4-8Q2-15 9-15','#ffe6c1',1.5));
}
function worm(x,y){
  return at(x,y,group('earthworm',
    p('M-26-3Q-35-18-17-18Q-12-18-7-13L-9-4Z',u('pk-worm'))+
    p('M-18-7C-6-9-14-40 7-49C23-57 37-43 31-31Q28-25 19-27C8-27 18-2 0-1Z',u('pk-worm'))+
    l('M-9-17Q-4-21 10-14M-8-23Q-1-28 10-20','#bb6778',1.8)+
    l('M-7-28Q0-48 15-47','#ffe9db',3.1)+
    e(12,-38,2.45,3.25,ink)+e(26,-40,2.25,3.1,ink)+l('M16-37Q20-32 23-38',ink,2)+
    e(9,-33,3.4,2,'#fa9f9d')+e(28,-36,1.9,2,'#fcafa7')+
    p('M-34 2Q-32-10-23-8Q-13-16-5-8Q2-11 8-6Q21-11 25 2',u('pk-dirt'),ink,2.6)+
    l('M-26-5l3-1M-15-9l4 1M8-4l5 0','#f7dbbc',1.9)+
    e(-36,4,5,2,'#a47d64')+e(30,4,4,2.4,'#a47d64')));
}
function heart(x,y,s=1){
  return at(x,y,p('M0-7C12-29 34-4 1 16C-32-5-10-25 0-7Z',u('g-rose'),'#ba647d',2)+
  l('M-11-5Q-11-11-6-10','#ffe8d7',2),-11,s);
}
function bag(x,y){
  return at(x,y,
    p('M-11-12Q-15-33 0-33Q16-33 11-12H6Q9-27 0-27Q-8-26-6-12Z',u('g-maple'),ink,2.6)+
    p('M-27-10L-22-18L24-17Q32-8 31 14L23 21L-26 18Z',u('g-maple'),ink,2.9)+
    p('M-27-8Q-25-16-17-14L16-14Q23-14 23-8L23 18Q22 23 15 22L-21 22Q-29 22-28 16Z',u('g-leather'),ink,2.5)+
    l('M-26-5H23L28-10','#bd8d77',2.4)+l('M-21-10H17',cream,1.9)+heart(-2,8,.61),8);
}
const cream='#fffdf7';
function marks(x,y,a=0,s=1,color='#e69297'){
  return at(x,y,l('M-10 2l-6-9M-2-3l-1-12M7-2l5-10',color,3.3),a,s);
}
function speed(x,y,s=1){
  return at(x,y,l('M-36-8Q-13-10-4-8M-52 1Q-36 0 0 1M-27 11Q-15 10-7 11','#dfa8aa',3.1),0,s);
}
function bench(x,y,w,high=false){
  const plank=`M${-w} -7Q${-w-3} -3 ${-w} 6Q-8 10 ${w} 6Q${w+5} -2 ${w} -7Q-20-10 ${-w}-7Z`;
  let art='';
  for(const sign of [-1,1]){
    art+=at((w-19)*sign,0,
      p('M-10-4L-14 37Q-9 43 3 39L8-3Z',u('pk-wood'),ink,2.8)+
      l('M-9 34L-6 10','#b0846b',1.7)+
      (high?p('M-7-5L-11-67L2-68L6-2Z',u('pk-wood'),ink,2.5):''),0,-sign,1);
  }
  const slat=p(plank,u('pk-wood'),ink,2.8)+l(`M${-w+6}-4Q1-6 ${w-6}-4`,'#ffedd1',1.7)+
    e(-w+13,0,2,2,'#8b6861')+e(w-13,0,2,2,'#8b6861');
  if(high)art+=at(0,-58,slat,0,1,1.27)+at(0,-32,slat,0,1,1.14);
  return at(x,y,group('bench',art+p(`M${-w} -6L${-w+16} -19L${w-14} -18L${w} -6Z`,'#f0cca6',ink,2.3)+slat));
}
function cone(x,y,s=1){
  return at(x,y,shadow(2,3,30,5)+
    p('M-28-5L-13-11H14L27-4V1Q4 10-27 2Z',u('pk-wood'),ink,2.7)+
    p('M-21-5L-5-52Q-2-55 5-52L22-5Q2 4-21-5Z',u('pk-leaf'),ink,2.7)+
    f('M-15-17L-12-26Q1-21 12-26L15-17Q2-12-15-17M-9-35L-7-42Q0-38 7-42L9-35Q0-31-9-35',cream)+
    l('M-4-48l-10 34','#fff0cd',1.7),0,s);
}
function hills(){
  function cloud(x,y,s=1){
    return at(x,y,f('M-77 0Q-86-25-51-23C-45-50-2-55 17-29Q45-35 51-16C75-17 84 2 70 5Q2 16-77 0','#f9c6c4'),0,s);
  }
  return group('sunset',e(146,-257,56,56,u('pk-sun'))+
    cloud(-237,-255,.93)+cloud(274,-250,.76)+cloud(179,-208,.58)+
    f('M-364-122Q-293-204-195-178Q-74-221 48-157Q150-215 235-158Q292-184 361-122Q151-61-364-122','#e4bfd1')+
    f('M-356-106Q-286-167-200-147C-44-120 46-199 156-144Q275-153 361-93L287-58L-255-66Z','#c9b8cd')+
    f('M-344-92Q-258-136-181-109Q-84-151-12-114Q182-154 342-87L242-23L-297-34Z','#b0a9bb'));
}
module.exports={defs,shadow,blades,field,daisy,rock,leaf,worm,heart,bag,marks,speed,bench,cone,hills};

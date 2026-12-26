'use strict';
const {ink,u,p,f,l,e,at,group,wash}=require('./gear');
const milk='#fffcf7', light='#fffdf8';
const defs =
  wash('bu-fur',['#fff8f4','#fffdfa','#fffaf6','#eedcd6'])+
  wash('bu-pink',['#fbc9c6','#f6b6bb','#efabb0','#cf8792'],'.32')+
  wash('bu-lining',['#896872','#6e5960','#654d58'])+
  wash('bu-ear',['#fffdf8','#fff8f3','#f5e3de'],'.3')+
  wash('bu-blush',['#f9ccca','#f7b5ba']);
function ear(tip,far) {
  const contour=far?'M-17 4C-22-21-20-63 2-65C25-66 23-31 14-2Q-1 9-17 4Z':
    'M-16 1C-23-27-21-65 2-65C25-65 23-24 14 5Z';
  return at(far?-21:22,-38,
    p(contour,u('bu-ear'))+
    f('M5-62C23-57 19-24 11-5L1-1C14-25 20-50 5-62','#ebd7d2')+
    l('M-13-33Q-12-50-4-55',light,3)+l('M-12-26l.3 2',light,2.4),
    tip+(far?-9:8),far?.94:1,far?.97:1);
}
function vent(x,y,a,s=1) {
  return at(x,y,e(0,.7,5.25,6,'#fcd2cd')+e(0,0,4.95,5.7,'#59444e')+
    f('M-4 0Q-2-4 3-2Q6 3 1 5Q-3 5-4 0','#745560')+
    l('M-3 0Q-2-2-.5-2','#987882',1.1),a,s);
}
function eye(x,y,expression) {
  let art='';
  if(['grin','giggle','beam'].includes(expression))
    art=l('M-7 2C-6-6 4-8 7 1',ink,3.4);
  else if(['rest','quiet'].includes(expression))
    art=l('M-7 0Q0 7 7-.4',ink,3.1);
  else art=p('M-7 1C-8-11 5-12 6-2C9 12-6 13-7 1Z',ink,ink,1.1)+
    f('M-5 4Q0 8 5 2Q2 12-5 4','#80616a')+e(-2.2,-4,1.4,1.45,milk);
  return at(x,y,art);
}
function mouth(m) {
  const smile='M-7-1Q-6 4 0 1Q6 4 7-1';
  if(m==='oops')return e(0,5,4,5.5,'#d47f89',ink,2.2);
  if(['concerned','nervous','quiet'].includes(m))return l('M-4 5Q-1 1 4 5',ink,2.2);
  if(m==='rest'||m==='calm')return l('M-7 1Q-4 6 0 2Q3 6 7 1',ink,2.1);
  const big=m==='beam'||m==='giggle';
  return at(0,1,p('M-6 1C-6 17 6 17 6 1L0 0Z','#854d5d',ink,2)+
    f('M-4 6Q-2 4 4 6Q0 16-4 6','#fcabb3')+l(smile,ink,2.1),0,big?1.6:1,big?1.35:1);
}
function head(m='happy',turn=0,tip=0){
  const side=!!turn, back=m==='back';
  const helmet='M-61 7C-63-27-36-55-2-55C36-56 62-32 62 4C62 32 43 49 8 48C-31 49-59 37-61 7Z';
  const inset=side?'M-45 34C-37 6-10-16 31-16Q58-14 60 8Q57 39 24 47Q-22 52-45 34Z':
    'M-54 23C-53-8-26-20 0-19C35-19 55-3 54 23C46 40 27 48 0 48Q-43 48-54 23Z';
  const face=side?'M-39 17C-36-1-7-12 25-11C48-10 60 1 58 21C57 42 34 54 10 54C-19 54-44 42-39 17Z':
    'M-50 15C-48-8-21-14 0-14C26-14 51-6 50 19C49 42 28 54 0 54C-34 54-52 39-50 15Z';
  let art=group('ears',ear(tip,true)+ear(tip*.6,false))+
    p(helmet,u('bu-pink'))+
    f('M52-21C65 0 60 28 35 39Q17 50-18 44Q37 37 52 11Q58-3 52-21','#d78998')+
    l('M-56-2C-52-27-27-52 5-50','#fff6ed',3.6)+
    l('M11-50l6 1','#ffe9e2',2.8)+l('M-58 5l.2 3','#fce5dd',2.5);
  if(back)return group('bunny-rear',art+
    l('M-53 22Q-8 55 52 24','#ae717f',2.1)+vent(-45,16,-8,.73)+vent(46,16,8,.73)+
    p('M-14 33Q2 36 15 33L13 43Q0 47-13 43Z',u('g-strap'),ink,2)+
    l('M-9 37L-9 41M-4 38L-4 42M1 38L1 42M6 37L6 41','#ac939d',1.2));
  art+=vent(side?-4:-17,-33,-34)+vent(side?28:17,side?-31:-33,-36)+
    p(inset,u('bu-lining'),ink,2.9)+
    l(side?'M-38 19Q-17-15 30-13':'M-49 9Q-37-16 1-16','#9e7c80',1.8)+
    p(face,u('bu-fur'))+
    f(side?'M-37 21Q-35-8 24-9Q40-9 51 3C27-10-24-1-37 21':
    'M-47 18C-52-19 41-24 48 12C37-14-37-10-47 18','#f1e1dd')+
    f(side?'M-32 36Q1 62 46 39Q8 67-32 36':'M-44 32Q0 65 43 34Q31 53 0 52Q-33 51-44 32','#f3e3de');
  const x=side?19:0, left=side?-7:-24, right=side?42:24;
  art+=e(left-8,30,10,7.6,u('bu-blush'))+e(right+5,29,side?7:10,7.4,u('bu-blush'))+
    l(`M${left-12} 28l-1 2m5-2l-1 2M${right+4} 27l-1 2m4-2l-1 2`,'#fff0dc',1.5)+
    eye(left,17,m)+eye(right,16.5,m)+
    at(x,21,p('M-3-1Q0-3 3-1Q0 4-3-1Z',ink,ink,1.5)+l('M0 0v3',ink,1.7)+mouth(m));
  if(['concerned','nervous','quiet','oops'].includes(m))
    art+=at(left,1,l('M-6 2Q1 2 4-3',ink,2))+at(right,1,l('M-4-3Q0 2 5 2',ink,2));
  if(side)art+=
    p('M-44 17Q-40 30-23 41L-9 49L-12 54Q-43 43-50 19Z',u('g-strap'),ink,2.3)+
    at(-24,43,p('M-7-4L6-5Q9-1 6 5H-6Z',u('g-strap'),ink,2)+l('M-3-2h5','#d6c2c4',1.7),31)+
    vent(-50,16,11,.75);
  else art+=vent(-55,12,6,.62)+vent(55,12,-6,.62);
  return at(0,0,group('bunny-'+m,art),0,turn<0?-1:1,1);
}
head.defs=defs;
module.exports=head;

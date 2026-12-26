'use strict';
const {ink,u,p,f,l,e,at,group,shoe,pad}=require('./gear');
const bunny=require('./bunny');
const {kitty,squirrel,catTail,squirrelTail,emptyHelmet}=require('./friends');
const coat={B:u('g-rose'),K:u('g-lilac'),S:u('fr-ginger')};
const fur={B:u('bu-fur'),K:u('fr-tabby'),S:u('fr-ginger')};
const fold={B:'#c47688',K:'#a384ab',S:'#ad7560'};
const head={B:bunny,K:kitty,S:squirrel};
const cream='#fffaf4';
function pom(){
  return p('M-16-2Q-15-15-3-15C3-19 16-12 15-3C21 6 11 15 4 14Q-6 19-13 10Q-21 6-16-2Z',u('bu-fur'))+
  l('M-12-2Q-9-11-4-10','#fff',2.6)+l('M-8 10Q0 14 9 7','#e5cfc9',1.8);
}
function tail(k,kind='regular'){
  if(k==='B')return pom();
  if(k==='S')return squirrelTail();
  if(kind==='gear')return at(-49,-112,emptyHelmet())+catTail('gear');
  return catTail(kind);
}
function sweater(k,turn=0,rear=false){
  const s=k==='S', dark=fold[k];
  const torso='M-25-30Q-5-42 21-31C32-23 43 8 40 21Q38 34 19 36C2 40-38 37-40 23C-44 8-35-17-25-30Z';
  let art=p(torso,coat[k])+
    f('M-37 18Q-13 35 24 24Q36 20 36 2C44 26 31 33 13 34C-8 36-35 35-37 18',dark)+
    l('M-35 6Q-34-8-24-21',k==='B'?'#ffe4da':'#fff4e7',2.5);
  if(s&&!rear)art+=at(10*turn,1,
    f('M-9-27Q-7-24-4-25L0-28L2-26L8-28C19-17 25 5 21 20C17 36-19 34-22 22Q-30-1-9-27Z',u('fr-bib'))+
    l('M-20 21Q-7 32 14 24','#f1d9c2',1.7));
  if(!s){
    art+=p('M-39 18C-20 27 24 28 39 18L39 25C33 39-30 42-39 25Z',coat[k],ink,2.2)+
    l('M-31 24l-1 4M-26 26l-1 4M-20 27l-.5 4M19 27l1 4M25 26l1 4M31 24l1 4',dark,1.1);
    if(!rear)art+=at(turn*9,0,
      p('M-12-1Q-2 1 12-1Q14 9 22 14Q18 19-1 19Q-18 19-22 15Q-14 9-12-1Z',coat[k],ink,1.9)+
      l('M-9 2Q-6 4 8 2M-17 14Q-12 10-11 7M11 7L16 13',cream,1.2)+
      l('M-13 15Q1 18 14 15',dark,1));
    art+=p(rear?'M-40-29Q-45-16-32-7C-7 20 19 11 36-10Q49-30 36-34Q6-40-40-29Z':
      'M-43-30Q-40-42-14-36L30-38Q49-35 42-20Q25-9 2-15C-24-12-44-13-43-30Z',coat[k],ink,2.9)+
      l(rear?'M-35-23C-23-8 7 2 31-18':'M-38-28Q-33-18-21-19',dark,2.2)+
      l(rear?'M-35-17Q-27-6-14-3':'M-37-32L-29-31',cream,1.7);
    if(!rear)for(const a of [-1,1]){
      const d=`M${turn*9+a*8} -20 q${a*3} 4 ${a*3} ${a===1?13:16}`;
      art+=e(turn*9+a*8,-20,3.5,3.5,dark)+l(d,ink,5.8)+l(d,'#fff6e6',2.35);
    }
  }
  return group(s?'bib':'hoodie',art);
}
// Hand positions are the centers of the paws. The guard sits just behind
// each wrist along the last segment of the bent arm.
function paw(k,kind='round'){
  if(kind==='up')return p('M-9 9Q-16 0-9-5Q-4-7-4-13Q-5-24 1-23Q7-23 6-10Q14-10 14-3L12 7Q7 15-9 9Z',fur[k],ink,2.8)+
    l('M8-3l5 1M8 3l4 1',ink,1.55)+l('M-7-3Q-3-4-2-8',cream,2);
  return p('M-12-4Q-10-13 2-12C10-12 14-6 13 1Q12 13-1 12Q-16 12-12-4Z',fur[k],ink,2.8)+
    l('M-7-5Q-3-10 4-8',cream,1.9)+
    l('M3 9Q9 7 10 3',k==='B'?'#e6d2ce':'#cd9f8d',1.45)+
    (kind==='hold'?l('M5-5l6 1M6 0l6 1',ink,1.45):'');
}
function arm(k,[x,y,cx,cy,X,Y,kind='round'],hand=true){
  const a=Math.atan2(Y-cy,X-cx)*180/Math.PI;
  const d=`M${x} ${y}Q${cx} ${cy} ${X} ${Y}`;
  const cuff=p('M-10-11Q-3-16 8-12Q12-2 8 12Q0 16-10 12Q-13 2-10-11Z',u('g-strap'),ink,2.6)+
    p('M-9-7Q-3-12 6-9Q10-2 6 7Q-3 10-9 7Z',u('g-pad'),ink,1.65)+
    l('M-6-6L1-7','#d4c6c7',1.35)+e(4,4,1.4,1.25,ink);
  const elbow=Math.hypot(X-x,Y-y)>44 ?
    at(X,Y,at(-32,0,
      l('M-1-9Q-3-5-1-3M0 5Q-2 7-1 10',fold[k],1.5)+
      l('M3-8Q1-4 3 0',cream,1.2)),a):'';
  return group('arm',l(d,ink,30)+l(d,coat[k],24)+
    at(0,-7,l(d,k==='B'?'#ffd2ce':k==='K'?'#efdaee':'#f8d5b1',2.8))+
    elbow+at(X,Y,at(-17,0,cuff),a)+
    (hand?at(X,Y,paw(k,kind),kind==='up'?0:a):''));
}
function leg(k,side,foot,knee,hip,tilt=0,toe=side){
  const [x,y]=foot;
  const [kx,ky]=knee;
  const d=`M${hip[0]} ${hip[1]}L${kx} ${ky}L${x+Math.sin(tilt*Math.PI/180)*20} ${y-17}`;
  const sock=tilt?at(x,y,p('M-13-20L-10-34L10-36L13-19Z',u('g-sole'),ink,2.3)+
    l('M-9-32Q1-28 10-33M-10-28Q2-24 11-29','#df8c98',1.9),tilt):'';
  return group('leg',l(d,ink,33)+l(d,fur[k],27)+sock+
    at(x,y,shoe(0,0,toe,tilt?1.04:.92),tilt));
}
function body(k,pose,details={}){
  const {m='happy',turn=0,angle=0,ears=0,face=[0,-145],chest=[0,-73,0],width=24,
    bend=0,knees=width,base=-37,arms=[[-24,-81,-47,-68,-44,-48],[24,-81,46,-69,45,-49]],
    forward=[],between='',under='',over='',feet,tailAt=[-31,-51,0,1],rear=false,hip=19}=details;
  const [tx,ty,ta,ts]=tailAt;
  const ff=feet||[-1,1].map(s=>[[s*width,0],[s*knees+bend,-37],[chest[0]+hip*s,base],0,s]);
  let art=at(tx,ty,tail(k,pose),ta,ts,Math.abs(ts))+under+
    ff.map((args,i)=>leg(k,i?1:-1,...args)).join('')+
    at(chest[0],chest[1],sweater(k,turn,rear),chest[2])+
    ff.map(([,knee],i)=>pad(...knee,i?10:-10,.91)).join('');
  if(rear&&k==='B')art+=at(0,-26,pom());
  const hands=arms.map(a=>arm(k,a));
  art+=hands.filter((_,i)=>!forward.includes(i)).join('')+
    at(face[0],face[1],head[k](m,turn,ears),angle)+between+
    hands.filter((_,i)=>forward.includes(i)).join('')+over;
  return group(k+'-'+pose,art);
}
function standing(k,pose='stand'){
  const poses={
    stand:{angle:k==='K'?-6:k==='S'?4:0,m:k==='K'?'grin':'happy',tailAt:k==='S'?[29,-53,3,-.88]:[-30,-54,-5,.93]},
    thumb:{turn:-1,angle:-7,ears:10,arms:[[-26,-77,-41,-66,-65,-76,'up'],[26,-79,46,-65,45,-47]]},
    cheer:{turn:-1,m:'grin',angle:9,ears:13,arms:[[-27,-76,-48,-69,-45,-94],[28,-75,17,-57,-21,-81]],forward:[0,1]},
    laugh:{turn:1,m:'giggle',angle:8,ears:-8,arms:[[-25,-80,-48,-65,-10,-75],[27,-76,54,-59,46,-80]],forward:[0,1]},
    wait:{turn:1,m:'calm',angle:-6,ears:-8,arms:[[-24,-78,-33,-62,9,-81],[29,-80,58,-70,46,-88]],forward:[0]},
    lunch:{m:'happy',angle:4,arms:[[-24,-78,-51,-78,-63,-68],[24,-79,45,-62,43,-46]]},
    beam:{m:'beam',angle:6,ears:9,width:29,arms:[[-30,-79,-59,-79,-76,-104],[25,-76,58,-75,76,-90]]},
    hold:{turn:-1,m:'concerned',angle:-10,face:[-6,-143],ears:9,tailAt:[35,-47,0,-1],
      arms:[[-25,-76,-43,-61,-64,-68,'hold'],[25,-78,41,-62,47,-48]]},
    hurt:{turn:1,m:'cry',angle:11,face:[2,-141],arms:[[-24,-79,-39,-57,-18,-57],[24,-76,41,-63,60,-73,'hold']]}
  };
  return body(k,pose,poses[pose]);
}
function riding(k,pose='ride'){
  const opts={
    ride:{turn:-1,angle:7,ears:23,m:k==='K'?'grin':'happy',face:[-8,-140],chest:[-1,-69,6],width:40,knees:41,bend:-6,
      tailAt:[29,-48,-9,k==='S'?-.84:-.98],arms:[[-27,-78,-54,-77,-80,-92],[26,-75,55,-62,79,-67]]},
    steady:{turn:1,m:'focused',angle:-5,width:45,knees:45,arms:[[-25,-75,-55,-80,-70,-62],[27,-75,55,-83,78,-78]]},
    carve:{turn:1,angle:-12,m:'happy',face:[9,-128],chest:[0,-60,9],width:42,knees:40,bend:11,base:-32,
      tailAt:[-32,-43,-14,.97],arms:[[-25,-68,-53,-67,-74,-56],[28,-71,59,-87,83,-85]]},
    coast:{turn:1,angle:-5,ears:-13,face:[6,-139],chest:[2,-68,4],width:42,knees:40,bend:6,
      arms:[[-26,-78,-54,-80,-82,-72],[27,-75,52,-77,76,-70]]},
    ollie:{turn:-1,angle:-9,ears:26,face:[-5,-128],chest:[2,-58,-6],base:-25,
      feet:[[[-46,0],[-55,-44],[-18,-29],0,-1],[[46,0],[37,-41],[17,-31],0,1]],
      arms:[[-25,-64,-54,-62,-81,-71],[28,-67,56,-77,78,-94]]},
    together:{turn:1,angle:-8,ears:-15,m:'grin',width:40,bend:8,tailAt:[-35,-52,-14,.9],
      arms:k==='B'?[[-25,-76,-52,-70,-76,-84],[25,-78,65,-81,78,-111]]:
        [[-23,-80,-45,-64,-63,-74],[24,-75,50,-71,61,-99]]},
    low:{turn:1,angle:12,ears:-16,m:'happy',face:[17,-119],chest:[-3,-53,17],
      feet:[[[-34,0],[-24,-34],[-22,-26],0,1],[[32,0],[44,-35],[13,-27],0,1]],
      arms:[[-27,-61,-18,-41,13,-51],[29,-63,49,-70,65,-53]]},
    push:{turn:1,angle:10,ears:-27,face:[31,-124],chest:[-7,-62,29],
      arms:[[-26,-72,-58,-50,-82,-53],[22,-72,58,-68,87,-54]],
      feet:[[[-106,20],[-51,-11],[-23,-34],48,1],[[49,0],[54,-40],[-7,-31],0,1]],tailAt:[-48,-45,0,1]}
  };
  return body(k,pose,opts[pose]);
}
module.exports={standing,riding,arm,paw,tail,sweater,body};


// The boards held up by Kitty and by the teachers are seen from opposite faces.
function displayDeck(grip=false){
  let art=p('M-27-76C-26-110 25-110 27-75Q29-5 27 74C27 108-25 109-27 76Q-29 12-27-76Z',
    u('g-maple'),ink,3.5)+
    p('M-25-76C-22-107 25-107 27-73L27 73C26 103-24 104-25 73Q-27-7-25-76Z',u(grip?'g-grip':'g-rose'),ink,2.4)+
    l('M-21-66Q-22-92 2-92M-21-61v5M-21 69Q-20 90-3 91',grip?'#bbafb3':cream,1.65);
  if(grip){
    for(const y of [-55,55])for(const i of [-1,1])for(const j of [-1,1]){
      art+=e(i*7,y+j*8,2.5,2.4,u('g-metal'),ink,1.3)+l(`M${i*7-1} ${y+j*8-1}l2 2`,ink,1.1);
    }
    return art+l('M-18-38l2-1M-19-34l1 0M12 26l1-1M15 23l1 0','#aaa0a6',1.3);
  }
  const axle=p('M-10-12H10V12H-10Z',u('g-metal'),ink,2.2)+
    p('M-21-4H21V4L8 5L1 13L-9 5L-21 4Z',u('g-metal'),ink,2.5)+
    e(0,1,4.4,4.4,'#85707a',ink,1.7)+e(-1,.25,2,2,cream);
  let wheels='';
  for(const i of [-1,1])wheels+=at(22*i,0,
    p('M-7-7Q-7-12 0-12Q8-12 8-8V8Q7 12 0 12Q-7 12-7 7Z',u('g-wheel'),ink,2.9)+
    l('M-4-7V6','#fff',2.2)+l('M5-7V6','#baa7a1',1.3));
  return art+at(0,53,axle+wheels,180)+at(0,-53,axle+wheels)+
    p('M1-9C17-26 28-1 2 15C-28-3-11-25 1-9Z','#fff6e2','#be6e83',2.1);
}
function hugBoard(){
  const deck=at(-16,-46,displayDeck(true),6,.53);
  return body('K','hug',{turn:-1,m:'nervous',angle:8,face:[6,-145],tailAt:[29,-49,12,-1],
    arms:[[-25,-80,-50,-79,-37,-69,'hold'],[29,-78,39,-63,5,-73,'hold']],
    forward:[1],between:deck+at(-36,-70,paw('K','hold'),-14,.89)});
}
// The backs of the folded knees and a little of the tread show
// when the friends sit with both heels out in front.
function seatedShoe(s){
  return at(s*26,6,
    p('M-18-5Q-24-34-11-38Q2-43 14-35Q20-30 17-8Z',u('g-leather'),ink,2.6)+
    l('M-9-34Q1-31 10-34M-11-29Q0-26 11-29','#ae8a7d',3.7)+
    l('M-9-34Q1-31 10-34M-11-29Q0-26 11-29',cream,1.85)+
    p('M-18-9C-23-24-13-28 1-28Q21-28 20-12Q18 2 2 2Q-14 3-18-9Z',u('g-sole'),ink,2.75)+
    p('M-14-10Q-16-24 1-24Q18-24 16-12Q14-2 0-2Q-11-2-14-10Z','#e1bd9b','#955f58',1.4)+
    l('M-9-18L-4-14L1-18L6-14L11-18M-9-12L-4-8L1-12L6-8L11-12','#b1816e',1.6)+
    l('M-9-20L-4-16L1-20L6-16L11-20','#fff1d9',1.05),s*9);
}
function sit(k,pose){
  const rest=pose==='rest', gear=pose==='gear', comfort=pose==='comfort', bench=['drink','watch'].includes(pose);
  const m={rest:'rest',gear:k==='K'?'oops':'oops',comfort:k==='S'?'sad':'quiet',watch:'happy',drink:'sip'}[pose];
  const turn=rest?-1:gear?(k==='B'?-1:0):comfort?(k==='S'?1:-1):1;
  const angle=comfort?(k==='B'?-14:9):rest?13:gear?5:pose==='drink'?-15:bench?-6:0;
  const aft=k==='K'?at(-57,-20,tail(k,'gear')):k==='S'?at(-30,bench?-51:-21,tail(k),-8):at(37,-25,pom());
  const seat=p('M-46-17C-50-37-27-52-1-47C26-53 52-38 49-17Q49 1 24-1H-28Q-45 0-46-17Z',fur[k]);
  const height=bench?-31:0;
  let art=aft+at(0,height,seat+at(0,-44,sweater(k,turn),angle*.5,1.07,1));
  for(const s of [-1,1]){
    art+=at(s*23,height,p('M-20-23Q-18-43 0-41Q20-39 19-17L14-4Q-14 4-20-23Z',fur[k])+
      (bench?l('M0-17L0 14',ink,30)+l('M0-17L0 14',fur[k],24):'')+
      (bench?shoe(0,31,turn||s,.94):'')+pad(-s*2,bench?-14:-37,10*s,.95));
  }
  if(!bench)art+=seatedShoe(-1)+seatedShoe(1);
  art+=at(comfort?(k==='B'?-10:6):rest?-4:0,-120+height,head[k](m,turn,rest?12:0),angle);
  let hands=[[-29,-52,-49,-29,-12,-29],[29,-55,48,-29,13,-28]];
  if(rest)hands=[[-29,-53,-52,-45,-16,-40],[33,-55,38,-43,6,-40]];
  if(gear&&k==='K')hands=[[-28,-55,-16,-34,-11,-5],[27,-55,18,-31,11,-5]];
  if(comfort&&k==='B')hands=[[30,-55,44,-35,23,-29]];
  if(comfort&&k==='S')hands=[[-29,-53,-43,-36,-17,-32],[28,-54,42,-40,12,-33]];
  if(bench)hands=[[-31,-50,-41,-29,0,-27],[29,-52,51,-38,26,-29]];
  if(pose==='drink')hands=[[-29,-54,-13,-36,41,-51,'hold'],[26,-52,64,-62,59,-71]];
  if(gear&&k==='B'){
    art+=at(-16,-48,pad(0,0,0,1.37),8);
    hands=[[-33,-50,-54,-45,-38,-45,'hold'],[31,-56,35,-40,7,-45,'hold']];
  }
  return group(k+'-'+pose,art+at(0,height,hands.map(a=>arm(k,a)).join('')));
}
function longKitty(){
  return group('kitty-measuring',
    at(-136,-16,catTail('measure'),-3,1.15,1)+
    p('M-148-2C-177-8-162-49-126-48L-64-42L-41-4Z',u('fr-tabby'))+
    p('M-119-3C-140-12-127-54-101-62Q-80-68-46-64L4-39Q13-6-23-1Z',u('g-lilac'))+
    p('M-106-62C-124-56-142-12-119-3L-108-2Q-125-31-97-63Z',u('g-lilac'),ink,2.6)+
    l('M-123-18l6 1M-122-25l5 1M-120-32l4 2M-118-39l4 2','#9b80a3',1.3)+
    p('M-62-91Q-87-93-93-70C-92-50-63-38-37-40Q-8-74-62-91Z',u('g-lilac'))+
    l('M-70-86Q-84-82-87-72','#fff3f2',2.6)+
    arm('K',[-60,-36,-66,-15,-26,-13])+at(43,-12,paw('K'),0,1.3,1)+
    at(0,-65,kitty('measure',1),9,1.03));
}
function rear(k,view=0){
  return group(k+'-sitting-back',
    (k==='B'?'':k==='S'?at(-19,-22,squirrelTail(),-18,.95):at(35,-14,catTail(),-2,-1,1))+
    p('M-48-6Q-64-23-33-46H31C64-40 63-6 37-3Q-4 3-48-6Z',fur[k])+
    arm(k,[29,-57,46,-48,45,-28])+arm(k,[-28,-57,-47,-49,-45,-27])+
    at(0,-43,sweater(k,0,true),0,1.18,1.12)+
    (k==='B'?at(0,-11,pom(),-10,1.28):'')+
    at(0,-124,head[k]('back',view),k==='S'?7:k==='K'?-6:0));
}
Object.assign(module.exports,{sit,displayDeck,hugBoard,longKitty,rear});

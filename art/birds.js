'use strict'

// Duck and Jay. Each miniature is drawn in local coordinates. The beaks,
// eyes, helmet shells and individual feathers can be edited independently.
const {shoe, pad} = require('./gear')
const ink = '#59464f'
const honey = '#e2a16d', apricot = '#cf795e', paper = '#fffaf2'
const line = (d, stroke=ink, width=2.4) => path(d, 'none', width, stroke)
const paint = c => c[0] === '@' ? 'url(#bi-'+c.slice(1)+')' : c
const edge = (w,c) => w ? ' stroke="'+c+'" stroke-width="'+w+'"' : ' stroke="none"'
const path = (d,c,w=3.15,s=ink) => '<path d="'+d+'" fill="'+paint(c)+'"'+edge(w,s)+'/>'
const wash = (d,c,o=1) => '<path d="'+d+'" fill="'+paint(c)+'" opacity="'+o+'" stroke="none"/>'
const oval = (x,y,a,b,c,w=0,s=ink) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+paint(c)+'"'+edge(w,s)+'/>'
const layer = (name,body) => '<g data-part="'+name+'">'+body+'</g>'
const at = (x,y,t,body,sx=1,sy=Math.abs(sx)) => '<g transform="translate('+x+' '+y+') rotate('+t+') scale('+sx+' '+sy+')">'+body+'</g>'
const hue = (key,loc,start,mid,end,off=.54) => {
  const tag = loc.startsWith('cx') ? 'radialGradient' : 'linearGradient'
  return '<'+tag+' id="bi-'+key+'" '+loc+'><stop stop-color="'+start+'"/><stop offset="'+off+'" stop-color="'+mid+'"/><stop offset="1" stop-color="'+end+'"/></'+tag+'>'
}
const light = 'cx=".4" cy=".36" r=".68"'
const top = 'x1=".35" y1=".07" x2=".52" y2="1"'
const side = 'x1="0" y1=".48" x2="1" y2=".65"'
const defs = [
  hue('down',light,'#fff1c4','#ffe6ac','#f5c785',.65),
  hue('flight',top,'#fff1c0','#ffe7ae','#f5c685',.62),
  hue('helmet',light,'#ffd5af','#f8b68d','#df9173',.72),
  '<radialGradient id="bi-cheek"><stop stop-color="#ffaaa9" stop-opacity=".9"/><stop offset=".8" stop-color="#ffb2ad" stop-opacity=".82"/><stop offset="1" stop-color="#fdb5ae" stop-opacity=".63"/></radialGradient>',
  hue('beak',top,'#ffce8d','#f8aa6e','#df8054',.75),
  hue('lining',top,'#8e5c5d','#a65756','#df7668'),
  hue('tongue',top,'#ffba9d','#f49689','#e47c78'),
  hue('pupil',top,'#4d3942','#55414a','#694d55'),
  hue('strap',top,'#83777c','#675961','#524450'),
  hue('rubber',top,'#aca0a2','#827980','#625664',.55),
  hue('steel',side,'#fff7ee','#d2cace','#988b94'),
  hue('water',side,'#daedf0','#b2d3d6','#80a9b2',.63),
  hue('label',side,'#fffbf1','#e9e6e4','#a4b9c0'),
  hue('cap',side,'#bbd4de','#91b0c6','#7591a4'),
  hue('stone',top,'#e8dad1','#c7bbc0','#a3969c'),
  hue('board',top,'#dba57c','#c48d71','#a56f5e'),
  hue('rose',light,'#ffd7d7','#f9b9bd','#dc909e'),
  hue('lilac',light,'#ede0ec','#dabfd9','#af94b7'),
  hue('sky',light,'#c4d9f0','#99b8e0','#7390bf',.67),
  hue('wing',top,'#bfd1ee','#94b5de','#758db7'),
  hue('navy',top,'#76687a','#5d5266','#453d53'),
  hue('milk',light,'#fffdf9','#fff8f3','#f3ded7',.73)
].join('')

function eye(x,y,t=0,s=1) {
  return at(x,y,t,oval(0,0,6.65,8.2,'@pupil',.6,'#4c3943')+
    wash('M-5 0Q-5-6 0-6.4Q-3-5-5 0','#a28383',.56)+
    line('M2 6Q3.3 5.4 4.1 4','#906e70',.95)+
    oval(-2.5,-4.1,1.25,1.25,'#ffefe0'),s)
}
function squint(x,y,t=0,s=1) {
  return at(x,y,t,wash('M-7.8 2C-7.4-2.1-4.5-5-.2-5S7.8-1.1 7.8 2C7.8 3.6 5.9 4.2 4.8 2.5C2.5-1.3-2.3-1.5-4.8 2.5C-5.9 4.2-8.1 3.6-7.8 2',ink),s)
}
function blush(x,y,s=1) {
  return at(x,y,0,oval(0,0,8.4,7,'@cheek')+
    line('M-3.6 1.1l1.1-2.4M-.6 1.4L.5-.9','#ffe0cb',1.25),s)
}
function vent(x,y,t,s=1,h=s) {
  return at(x,y,t,oval(0,0,4.8,4.15,'@pupil',1.15)+
    wash('M-4 0C-3.2-3.8 2-4.3 3.5-1.6Q-.9-3.4-4 0','#aa7a76')+
    line('M-3 4Q0 5.7 3.5 4','#ffce9f',.75),s,h)
}
// A two-piece bill allows the lower half to open as Duck laughs.
function bill(open,joy=false) {
  return layer('bill',
    (open ?
      at(0,0,0,path('M-11-.3C-10 6-7.3 13 0 13C5.5 13 9.4 7.9 11-.8Z','@lining',2.5)+
      wash('M-8.1 5.6Q-3.5 2.7-.1 5Q3.8 4.1 6.6 7.1Q-.8 17.6-8.1 5.6','@tongue')+
      line('M-5 6.6Q-3.6 6.1-2.4 6.3','#ffb9a4',1.1),1,joy?1.31:1)
    : path('M-10 0C-8.6 10 7 10.2 10-.1Z','@beak',2.4))+
    path('M-13-1C-12-3.5-9.7-4-7.3-5.9C-3.5-9.4 2-10 6.5-6.4C9.3-4.2 12.2-3.3 13-1C14.2 2 11.1 3.5 7.8 2.6C1.2.6-1.7 1-7.5 2.6C-11 3.6-14.1 1.7-13-1Z','@beak',2.4)+
    wash('M-11-.5Q-6.3-2.3-4.5-5.5Q.6-9.8 5.9-5.3Q-.2-7.6-3.9-3.9Q-7.7-.3-11-.5','#ffe3a8')+
    oval(-3,-4.2,.94,.74,'#cc7956')+oval(3.1,-4.2,.94,.74,'#cc7956'))
}

function pencil() {
  return layer('pencil',at(-32,7,34,
    path('M-4-21Q-4-26 0-26Q4-26 4-21V-16H-4Z','@rose',1.9)+
    path('M-4-14H4V10L0 19L-4 10Z','@down',2)+
    wash('M-3-14H3V10Q0 8-3 10Z','#ffca60')+
    wash('M.8-14H3V10L.8 9.2Z','#e59248')+
    line('M-1.9-12V8',paper,1)+
    path('M-4.5-19H4.5V-14H-4.5Z','@steel',1.8)+
    line('M-3-16.7H2.5','#998793',.75)+
    wash('M-1.9 14Q0 13 2 14L0 19Z',ink)))
}

function duckHead(expression,withPencil=false) {
  const laugh = ['laugh','cheer','effort','giggle','joy'].includes(expression)
  const worry = expression === 'hmm'
  const lookDown = ['hmm','list'].includes(expression)
  const near = lookDown ? -3 : -5
  const far = lookDown ? 37 : 34
  return layer('face',
    path('M-58 4Q-54 47-6 55C33 59 55 40 58 10L51-23L-36-32Z','@strap')+
    line('M-55 16Q-49 41-10 50','#f5c48d',3.5)+
    path('M-44-13C-47 5-40 37-16 47L-12 44Q-34 24-32-10Z','@rubber',2.2)+
    line('M-38 11Q-36 28-23 38','#a69597',1.7)+
    path('M-33 0C-30-26 0-32 20-30C43-28 52-13 55 8C62 26 51 42 33 49C10 58-15 52-27 41Q-40 29-33 0Z','@down')+
    wash('M-31 2C-27-27 7-23 17-24Q46-28 52 6Q38-20 6-9C-17-6-20-1-28 16L-31 24Q-34 17-31 2',honey,.43)+
    wash('M-34 21Q-30 39-5 45C13 50 39 48 52 30C46 46 24 53 10 51C-12 51-31 42-34 21',honey,.27)+
    blush(near-12,27)+blush(far+10,25,.78)+
    (expression==='giggle'?
      line('M-12 8Q-7 8-1 13Q-6 13-12 16M40 7Q35 7 30 12Q36 12 40 15',ink,3.3)+line('M-18 10L-15 12M43 11L46 9',ink,1.7):
      laugh ? squint(near,14,expression==='joy'?7:-5)+squint(far,12,expression==='joy'?-4:8,.87)
    : eye(near,lookDown?16:13,-4)+eye(far,lookDown?15:11,-2,.93))+
    (worry?line('M-12 0Q-4-4 3-2M29 4Q35 5 41 0',ink,2.5):'')+
    (expression==='list'?line('M-11 6Q-6 3-.5 4M33 2Q38 .2 42 3',ink,1.8):'')+
    (expression==='effort'?line('M-11 3Q-4 5 1 3M30 1Q35 2 40-1',ink,2):'')+
    at(lookDown?17:15,lookDown?27:23,-4,bill(!worry && expression!=='list',expression==='giggle'||expression==='joy'))+
    path('M-61 10C-66-30-34-54-1-54C28-55 59-37 62-2Q63 12 55 13C52-7 37-15 17-15C-2-15-24-8-29 7C-32 17-33 24-42 24Q-46 24-49 28Q-59 28-61 10Z','@helmet')+
    wash('M-60 6C-62-37-25-54 4-52C22-51 41-44 50-31C34-45 14-50-3-48C-31-45-55-28-60 6',paper)+
    wash('M-47 22C-33 24-39 5-24-6C-6-20 30-26 48-13C56-8 61 3 56 10C53-9 37-17 17-17C-3-17-26-9-31 6Q-32 23-43 22L-49 26L-53 24Z',apricot,.62)+
    line('M-50-15Q-47-23-38-29','#ffe9c7',1.55)+
    oval(-34,-32,1.8,1.4,'#ffe8c9')+
    vent(-1,-29,-28)+vent(26,-31,33,.93)+vent(-51,9,-20,.7,1.03)+
    path('M-30 39Q-26 34-22 36L-12 42Q-9 43-12 49L-14 52Q-22 51-31 45Q-33 43-30 39Z','@rubber',2.3)+
    line('M-27 39L-18 44','#bbb1b3',1.3)+line('M-16 44L-19 50','#594652',1.2)+
    (withPencil?pencil():''))
}

// A layered cuff around the root of an outstretched wing. Positive x
// runs from shoulder to leading feather.
function cuff(x,y,t=0,s=1) {
  return layer('wing-guard',at(x,y,t,
    path('M-9-11Q-7-17 8-13L12-11Q8 0 11 11Q1 16-8 13C-14 8-15-4-9-11Z','@strap',2.5)+
    path('M-9-11Q-6-15 5-13Q-2-5 3 12Q-9 15-11 8Q-15-2-9-11Z','@rubber',2.1)+
    line('M-8-7Q-6-10-1-10','#c4b7b7',1.5)+
    line('M6-10Q2-1 7 10','#96888d',1.4)+
    oval(-8,4,1.5,1.4,ink)+oval(-8,3.65,.7,.75,'#decfd0'),s))
}
function holding(x,y,t=0,s=1,hiddenRoot=false) {
  return layer('clasped-wing',at(x,y,t,
    (hiddenRoot?oval(-23,0,15,13,'@flight',2.6):path('M-34 9C-18 19-6 14 10 11C22 8 27-9 15-13C6-15-13-12-22-11Q-31-10-33-8','@down',2.8)+
    wash('M-34 9Q-18 11-2 5Q8 6 19-2Q15 9 6 10Q-20 16-34 10',honey,.24)+
    line('M-25-8Q-20-10-16-9','#fff4d1',1.4))+
    cuff(-11,1,3,.95)+
    path('M-4-11C4-14 19-17 22-8C25 1 17 12 1 12Q-12 6-4-11Z','@flight',2.6)+
    wash('M-2 6Q13 11 21-6Q19 8 3 10Q-.5 10-2 6',honey,.35)+
    line('M1-9Q7-12 12-11','#fff7dc',1.7),s))
}
function outstretched(x,y,t,s) {
  return layer('spread-wing',at(x,y,t,
    path('M-8 12C6 19 33 19 38 11Q47 11 53 3Q56-1 51-3C65-14 57-25 46-21Q23-13 6-14Q-6-15-12-7','@flight')+
    wash('M-7 10C15 18 36 11 45 4Q43 7 40 8Q48 7 52 1Q51 6 39 10Q35 16 14 15Z',honey,.42)+
    wash('M39 1Q53-5 56-13Q57-5 46-1Z',honey,.53)+
    line('M51-3Q48-1 42 0M38 11Q35 11 31 11',ink,1.65)+
    line('M22-12L46-18Q51-20 54-16','#fffaf1',1.6)+cuff(16,1,3,1.01),s))
}
function leg(x,y,ax,ay,t=0,dir=1,color='@flight') {
  const dx=ax-x,dy=ay-y
  return layer('leg',at(x,y,0,
    path('M-13-15L13-15L'+(dx+10)+' '+(dy+5)+'Q'+dx+' '+(dy+10)+' '+(dx-10)+' '+(dy+5)+'Z',color,2.85)+
    at(dx,dy,t,shoe(dir*3,t?18:16,dir,.92))))
}
function tail(x,y,t=0,s=1) {
  return layer('tail',at(x,y,t,
    path('M15-13C0-10-15-14-20-18C-30-25-36-15-28-5Q-37-6-30 5Q-26 10-22 10C-24 16-13 23-2 25L14 23Z','@flight')+
    wash('M-29-9Q-26-6-19-2L-27-4Z M-28 4Q-24 8-13 9L-21 11Z M-20 13Q-11 19 4 18L10 24C-7 24-15 21-20 13',honey,.52)+
    line('M-28-5L-23-3M-22 10L-18 10',ink,1.4)+
    line('M-29-14Q-29-19-23-17Q-17-13-11-13',paper,1.7),s))
}
function torso(x,y,t=0,s=1,sy=Math.abs(s)) {
  return layer('breast',at(x,y,t,
    path('M-19-37Q-42-27-43-1C-44 23-24 34 1 34C30 35 47 17 41-10Q35-35 14-38Z','@down')+
    wash('M-41 3Q-38 23 1 26Q32 27 40 3C39 23 22 34-1 32Q-39 32-41 3',honey,.28)+
    wash('M-35-22Q-4-4 35-21L23-34H-23Z','#ce8157',.29)+
    line('M31-15Q38-8 37-2','#fff7da',1.9),s,sy))
}

function stand() {
  return tail(-42,-62,0,.99)+leg(-20,-38,-23,-17,0,-1)+leg(20,-38,23,-17)+
    holding(41,-60,61,.83)+torso(-2,-66,3)+holding(-40,-60,112,.85)+
    pad(-22,-35,-6,.8)+pad(21,-35,6,.8)+at(0,-145,-6,duckHead('grin'))
}
function ride() {
  return leg(-25,-39,-29,-17,0,-1)+leg(23,-39,35,-17,0,-1)+
    outstretched(-31,-75,10,-.99)+torso(3,-66,7)+outstretched(37,-68,-4,1.03)+
    pad(-26,-36,-12,.89)+pad(27,-35,-20,.88)+at(0,-145,11,duckHead('joy'),-1)
}
function pebble() {
  const rock = layer('pebble',at(58,-94,-8,
    path('M-13 2C-14-6-6-9 0-10C8-12 14-6 12 2Q4 11-8 8Q-12 7-13 2Z','@stone',2.6)+
    wash('M-12 1Q-8-10 4-8Q-5-6-6-3Z','#ffefe2')+
    wash('M-3 1Q5 2 11-4Q11 5 0 5L-8 6Z','#97868a',.55)+
    oval(3,-4,1.5,1.2,'#97868a')+oval(7,-3,.8,.8,'#948087')+oval(-5,0,1,1,'#9a8685')))
  return leg(-18,-39,-23,-17)+leg(21,-39,26,-17)+tail(-28,-62,2)+
    holding(61,-73,-47,1.03,true)+torso(-2,-66,0)+
    pad(23,-36,-8,.76)+pad(-16,-35,-3,.83)+
    at(3,-144,8,duckHead('hmm'))+rock+holding(27,-72,-27,1.08)
}
function plan() {
  const board=layer('clipboard',at(44,-77,-6,
    path('M-19-29Q-18-33-14-33H31Q35-33 34-28L16 23Q14 27 10 27H-34Q-38 27-37 23Z','@board',2.8)+
    line('M-19-22L-16-30L30-30','#f2c8a2',1.4)+
    line('M-33 23H11L24-11','#a67463',1.9)+
    path('M-6-25L-3-34Q-2-36 4-36C7-45 17-46 17-36Q24-37 22-32L20-25Z','@steel',2.5)+
    oval(10.2,-37.3,2.1,1.7,'@strap',1.2)+
    line('M-2-28L0-33L5-33','#fffcf5',1.5)))
  return leg(-21,-39,-25,-17)+leg(21,-39,24,-17)+tail(-34,-64,6)+torso(-3,-66,5,1.08,1)+
    pad(-20,-35,-6,.85)+pad(22,-36,3,.82)+at(-2,-145,-6,duckHead('list',true))+
    board+
    path('M64-68C63-73 69-84 76-83C87-83 84-66 74-60Q63-54 63-63L66-68Z','@flight',2.65)+
    line('M69-75Q74-81 78-79',paper,1.5)+
    path('M-28-64C-23-45 8-43 14-58Q24-58 24-68C23-78 3-82-12-80','@flight',2.85)+
    wash('M-23-59Q-5-49 13-63L11-56Q-7-44-23-59',honey,.3)+
    line('M-10-77Q5-78 14-73',paper,1.7)+line('M14-58L10-59',ink,1.9)
}

// Cork steps, cap ribs, metal collar and the loop stay visible at book size.
function bottle(blue=true) {
  const color=blue?'@cap':'@rubber'
  let ribs=''
  for(let i=-8;i<=8;i+=3.2) ribs+=line('M'+i+' -22v4.5',blue?'#658598':'#695766',1)
  return layer('flask',
    path('M-12-17C-25-20-18-37-8-32Q-4-30-4-24L-9-23C-9-31-19-28-13-22L-10-21Z',color,2.2)+
    line('M-17-26Q-16-31-12-31','#eadfdc',1.4)+
    path('M-9-20V-15C-13-13-15-11-15-5L-15 22Q-15 29 0 29T15 22L15-5Q15-13 9-15V-20Z','@water',2.8)+
    wash('M-12 17C-10 25 11 25 13 17V21Q12 26 0 27Q-12 27-12 22Z','#568290',.5)+
    wash('M-12 16V-6Q-12-12-7-12Q-10-9-9 15Z','#f9fffb',.72)+
    line('M-6-11L-3-11','#f3f9f4',1.25)+
    (blue?path('M-14-5Q-3-1 14-5V19Q4 23-14 19Z','@label',1.1,'#86949f')+
      path('M-1 1C-15 17 12 18-1 1Z','@cap',1.05,'#7698ac')+
      line('M-3 9Q-3 11-1 11','#eef9f4',1.2):'')+
    path('M-12-24Q-11-28 0-28Q11-28 12-24V-16Q2-12-12-16Z',color,2.45)+
    line('M-10-23Q-6-21 10-23','#d7d8d8',1.5)+ribs+
    (blue?path('M-4-24V-32Q0-36 4-32V-24Q1-22-4-24Z','@rubber',2)+
      line('M-2-31V-28','#dfd8d3',1.35):''))
}

function lunch() {
  return leg(-21,-40,-23,-17,0,-1)+leg(21,-40,24,-17,0,1)+tail(35,-69,-7,-.94)+
    oval(-41,-68,15,18,'@flight',2.85)+torso(1,-66,-2,-1)+
    pad(22,-35,-7,.84)+pad(-22,-35,2,.84)+at(4,-145,7,duckHead('laugh'),-1)+
    at(-22,-70,0,bottle())+
    at(-46,-61,65,cuff(-4,0,-10,.82))+
    path('M-44-66Q-38-81-29-69C-23-60-31-50-40-53Q-47-55-44-66Z','@flight',2.65)+
    line('M-41-64Q-39-69-37-69',paper,1.45)+holding(3,-65,-11,-1.02,true)
}

function foldedShirts() {
  return layer('stack-of-sweatshirts',at(51,-76,-6,
    path('M-50 6Q-55-9-31-16L30-14Q51-11 53 3Q57 22 38 24Q7 23-23 26C-43 28-53 18-50 6Z','@lilac')+
    wash('M-48-1Q-28-8-7-6L31-12Q49-9 51 4Q46-3 22-2L-16 3Q-40-2-48 3Z','#926b94',.28)+
    wash('M-46 12Q-36 25-12 19Q3 16 26 18Q44 20 51 9C47 26 19 19-2 23C-16 23-39 30-46 12','#986a96',.4)+
    wash('M-18 17Q-19 6 2 5Q28 4 45 8Q21 7 0 10Q-16 11-18 17','#a37d9f',.44)+
    line('M-14 13C-9 3 6 8 18 6Q34 4 40 10M33 6L41 4',ink,2.15)+
    line('M-10 17C-7 14 2 14 5 14','#f5e8f4',1.5)+
    path('M-54-17C-54-33-39-42-21-42Q-3-42 18-44C43-48 59-36 51-19Q56-12 49-3C31-9 14-6-7-4C-29-1-50 0-54-17Z','@rose')+
    wash('M-51-24Q-45-41-17-40L-4-40C-28-37-40-39-51-24M10-41Q44-48 48-32Q36-42 10-41',paper)+
    wash('M-51-15C-33-5-24-4-1-9Q31-15 50-6C18-12-2-5-27-5Q-45-5-51-15','#bc6b80',.43)+
    wash('M-42-15Q-44-28-24-23Q-14-21 0-23Q28-31 48-23L47-20Q34-26 7-21C-10-18-6-15-25-20Q-40-21-42-15','#cf7583',.4)+
    line('M-42-18C-35-25-26-17-11-19Q8-21 20-23Q43-26 51-19',ink,2.25)+
    line('M-32-32Q-17-34-5-33','#ffd8d9',1.65)+
    [9,25].map((x,i)=>at(x,-34,i?-7:2,
      oval(3,15,3,2,'#b46874',1.4)+
      path('M-3 0C-4-4 1-4 2-1Q7 4 5 15Q4 18 1 15Q2 4-3 0Z','@milk',1.8))).join('')))
}
function shirts() {
  return leg(-20,-36,-39,-23,19,1)+leg(16,-39,39,-38,-26,1)+
    tail(-41,-65,4,.98)+torso(-10,-68,3,1.04,1.05)+
    pad(-24,-33,17,.88)+pad(23,-43,-34,.88)+
    at(-20,-145,-10,duckHead('effort'))+at(53,-130,1,bottle(false),-1.22)+
    foldedShirts()+
    path('M-45-70Q-30-50-5-63L-3-86Q-15-93-31-92','@flight',2.8)+
    wash('M-43-70Q-25-55-6-73L-7-64Q-23-53-43-70',honey,.4)+
    cuff(-17,-76,7,1.06)+
    path('M-7-87C1-83 21-90 20-82Q20-77 15-75C23-75 16-64 7-63Q-4-61-9-65Q-12-78-5-87Z','@flight',2.8)+
    wash('M-6-69Q6-65 17-72Q11-60-8-67Z',honey,.4)+
    line('M-3-82Q3-81 12-83',paper,1.65)
}

function watch() {
  return tail(-33,-68,17,.96)+leg(-8,-41,-10,-17)+leg(30,-41,39,-17)+
    torso(-1,-68,-6,1,1.025)+at(2,-145,-13,duckHead('cheer'))+
    pad(-8,-38,-8,.92)+pad(33,-39,-7,.89)+
    holding(-8,-74,-48,1.03,true)+holding(39,-75,60,-.84,true)
}

function foot(x,y,t=0,s=1) {
  return layer('webbed-foot',at(x,y,t,
    path('M-12 1Q-10-6-5-9L5-9C12-5 17 5 9 5Q6 5 5 4Q1 7-4 4Q-13 7-12 1Z','@beak',2.35)+
    line('M-4 4V1.5M5 4L4 1','#bd6a54',1.4)+
    line('M-8-.7Q-7-4-4-4','#ffe4ab',1.3),s))
}
function low() {
  return tail(47,-40,-32,-1.06)+
    path('M-15-55Q-64-84-68-53Q-73-28-47-11Q-36-1-10-2C29 0 55-5 61-26Q77-70 35-56Z','@down')+
    wash('M-66-48Q-57-12-15-9Q29-8 55-18C35 4-22 0-43-11Q-65-25-66-48',honey,.38)+
    line('M-64-51Q-63-64-47-62',paper,1.7)+
    at(-4,-85,14,duckHead('giggle'),-1)+
    path('M46-17C68-18 74-46 51-46Q25-47 13-32Q21-14 29-10','@flight',2.9)+
    line('M42-42Q55-46 60-38',paper,1.75)+
    cuff(21,-22,120,1.06)+cuff(-42,-23,64,1.04)+
    path('M-45-9Q-35-28-22-16Q-10 6-35-3Z','@down',2.5)+
    path('M-1-4Q.5-25 15-19Q24-16 26-8L19-2Z','@down',2.5)+
    foot(-37,-5,7,.8)+foot(21,-5,-5,-.8)
}

// Profile for the school bench. The helmet shell reaches lower in back,
// the far vent recedes, and the whole chin strap is visible from the side.
function duckClass() {
  const head = layer('profile',
    path('M-42 27Q-56-19 4-24Q56-27 60 7Q62 34 39 46Q17 58-12 46Q-33 40-42 27Z','@down')+
    path('M-27 38L-19 22L-2 7Q6 41 37 46C18 55-6 51-27 38Z','@strap',2.5)+
    line('M-22 34Q-10 43 7 46M-5 22Q0 34 11 39','#a4969b',2.2)+
    path('M-12 30Q-6 27-3 28L13 41L7 47Q-4 44-12 30Z','@rubber',2.2)+
    line('M-6 31L5 40','#aba1a2',1.4)+
    wash('M-2 19Q5-26 47-11L55-2Q19-9-2 19',honey,.52)+
    wash('M4 13Q11 43 39 39L51 31Q41 47 22 44Q4 34 4 13',honey,.45)+
    blush(29,26,1.05)+eye(44,11,1,.94)+
    path('M57 9Q58 3 63 5L77 8Q84 10 78 16Q75 26 61 27Q53 24 57 9Z','@beak',2.85)+
    line('M78 15Q66 21 57 19',ink,2.3)+line('M61 9L69 10','#ffe5b7',1.6)+
    oval(63,12,1,.9,'#b66b56')+
    path('M-63 8C-69-30-33-55 1-54C27-54 51-37 57-15Q60-5 52-7C32-12 8-2 4 13C1 30-7 37-24 38Q-59 39-63 8Z','@helmet')+
    wash('M-61 12C-67-28-34-52 1-52Q28-51 42-33C17-54-24-50-44-26Q-59-10-61 12',paper)+
    wash('M-53 25Q-2 47 1 8Q14-19 50-13L55-9Q21-14 3 10Q0 32-16 35Q-41 40-53 25',apricot,.72)+
    line('M-48-14Q-44-24-29-32','#ffe9cf',1.8)+
    vent(-8,-29,-32)+vent(27,-34,37,.91)+vent(-23,20,1,.93,1.18))
  return layer('seated-duck',
    oval(33,-23,22,18,'@flight',2.8)+pad(33,-22,-35,.91)+
    path('M-39-44Q-32-61-6-77Q21-84 38-58Q52-31 29-10Q15 1-16-1C-47-3-68-11-66-28Q-66-34-60-35C-69-56-57-55-45-46L-38-42','@down')+
    wash('M-64-26Q-49-12-19-12Q29-13 41-44Q40-1-11-3Q-61-2-64-26',honey,.33)+
    line('M-60-35Q-58-32-52-31M-62-19Q-60-16-53-16',ink,1.7)+
    line('M-60-43Q-58-50-49-44',paper,1.9)+
    wash('M-29-56Q4-40 39-50L25-70H-10Z',honey,.36)+
    holding(3,-36,-59,-.88,true)+
    at(-1,-113,-9,head))
}

// Jay's primaries overlap from the outside in. The blue saddle gives way to
// a cream breast and the band continues around the nape underneath the eye.
const blueShadow='#6582b0'
function tuft(sideView) {
  const shape = sideView ?
    'M-43-9Q-51-20-45-18Q-52-38-40-29Q-46-52-36-47C-27-36-10-41 10-35C43-26 54-6 46 17Q38 45 7 47Q-47 46-43-9Z':
    'M-48-6Q-54-21-47-17Q-52-36-40-27Q-46-52-37-48C-28-36-5-41 10-35C39-30 54-4 48 17Q40 46 6 47Q-51 47-48-6Z'
  const mask = sideView ?
    'M-23 19C-25-9-10-16 3-12C15-10 23 5 23 5C22-18 33-22 42-9Q49-2 46 17Q38 45 7 47Q-17 45-23 19Z':
    'M-36 20C-39 3-29-13-15-12C3-12 11 5 12 13C14-7 30-20 42-7Q51 1 48 17Q40 46 6 47Q-27 45-36 20Z'
  return layer('crest',
    path(shape,'@sky',3.25)+
    wash('M-40-36Q-40-45-38-46C-29-33-10-39 10-33Q33-29 43-8Q24-31-3-31Q-27-32-40-40Z','#fffdf5')+
    wash('M-41-31L-35-25Q-41-26-44-30M-45-19Q-43-14-39-12L-43-12Z',blueShadow,.82)+
    wash('M-26-33Q-19-29-15-29L-28-29Q-21-26-14-26L-3-27Q-21-30-26-33','#cde1f4')+
    wash(sideView?'M-42 5Q-26 14-13 12L0 46Q-37 43-42 5':'M-47 7Q-30 16-18 14L-8 45Q-44 40-47 7','@navy')+
    wash(sideView?'M-39 7Q-34 24-23 28L-14 24Q-31 20-39 7':'M-45 10Q-42 23-32 29L-29 19Q-42 16-45 10',blueShadow,.35)+
    wash(mask,'@milk')+
    wash(sideView?'M-22 25Q9 54 41 22C29 48-8 55-22 25':'M-34 23Q5 56 43 20Q38 43 9 45Q-21 45-34 23','#dab6b5',.26)+path(shape,'none',3.25))
}
function jayFace(mode) {
  return layer('face',
    tuft(false)+eye(-9,10,2,.94)+eye(32,10,-4,.86)+
    blush(-22,23,.91)+blush(38.1,22,.65)+
    (mode==='listening' ? line('M-15-1Q-11-4-6-3M28-3Q31-5 35-3',ink,1.6):'')+
    path('M3 14C3 25 9 32 14 28Q20 25 20 13Z','@lining',2.4)+
    wash('M6 21Q12 18 16 23Q10 33 6 21','@tongue')+
    path('M2 16Q4 9 10 9Q15 8 21 15Q23 18 19 18L12 20L4 18Q1 18 2 16Z','@navy',2.25)+
    wash('M4 16Q9 6 18 14Q10 11 4 16','#ddd6d4')+
    oval(7,15,.95,.65,'#a28e92'))
}
function jayProfile(calling=false) {
  return layer('profile',
    tuft(true)+blush(3,24,.94)+eye(14,10,-4,1.1)+(calling?line('M5-5Q12-10 16-7',ink,2):'')+
    (calling?
      path('M30 12Q33 7 54 2Q47 10 47 13L51 25Q33 24 30 12Z','@lining',2.5)+
      wash('M34 14Q41 11 45 22Q37 22 34 14','@tongue')+
      path('M30 12Q28-1 44-2Q54-3 56 1Q45 5 30 12Z','@navy',2.55)+
      path('M31 15Q39 20 50 22C55 24 51 26 44 26Q35 24 31 15Z','@navy',2.15)+
      line('M33 6Q36-.3 47 .5','#e7d7d3',1.65)
    : path('M34 10Q42 1 56 8Q54 16 46 20L35 13Z','@navy',2.45)+
      line('M36 11Q43 13 55 8',ink,1.7)+line('M40 9Q42 6 50 8','#ebdfd8',1.5)))
}
function jayTail() {
  return layer('fan',
    path('M-9-11Q9-6 29-14C42-20 47-9 34-2C44 4 32 12 22 9Q22 18 10 14Q-4 12-12-2Z','@wing',2.85)+
    wash('M3-5Q17-5 36-13Q28-5 9-1Z M11 2L31-3Q27 3 18 4Z','#d1e2f6',.63)+
    wash('M-5 2Q11 9 19 7L21 11C9 17 3 8-5 2M20 4Q32 7 36 2Q32 11 21 7Z',blueShadow)+
    line('M34-2Q31 0 26 0M22 9L17 6',ink,1.7))
}
function jayBody() {
  return layer('breast',
    path('M-27-28Q-46-11-34 15C-26 33 3 39 23 25Q42 11 34-10Q27-27 18-34Z','@sky')+
    wash('M-20-25C-16-11-37 7-28 20C-16 32 0 35 23 25Q41 11 31-9C18-13 12-15 9-26Z','@milk')+
    wash('M-35 2Q-26 24 0 25Q19 26 31 11Q19 35-11 29Q-35 22-35 2','#c6a3ad',.27)+
    wash('M-29-23Q-7-7 30-14L17-32Z','#9d7581',.22)+
    line('M-34 15C-26 33 3 39 23 25Q42 11 34-10',ink,3.15))
}
function jayFoldedWing() {
  return layer('folded-wing',
    path('M-13-15Q5-26 15-13Q30 7 36 10Q43 18 29 18Q23 27 14 20Q11 26 3 22Q-3 19-10 11Q-20 0-13-15Z','@wing',2.8)+
    line('M29 18Q24 17 20 13M14 20L10 14',ink,1.75)+
    line('M-8-12Q3-19 10-12','#e5eefd',1.65)+
    wash('M-8 11Q8 22 11 16Q19 22 26 17Q22 21 16 20L11 19Q8 26-8 11',blueShadow,.72)+
    wash('M5-8L13 0Q15 4 12 4L10 3L4-5L4-8M1-3Q4 0 5 5Q3 7 1 4L-2 0Z','#c5dcf3',.76)+
    line('M14-4L19 2','#bed4ef',1.65))
}

function jayClass() {
  return at(-12,-36,0,jayBody(),-1,1.11)+
    at(26,-23,9,jayTail(),1.2)+
    path('M-22-36C-57-44-63-13-38-6Q-10 2-2-16Q-2-31-22-36Z','@wing',2.65)+
    cuff(-32,-20,-27,.88)+
    path('M-11-47Q-8-17 13-15L27-32L1-52Z','@wing',2.6)+
    cuff(3,-25,45,.8)+
    at(15,-47,-10,jayFoldedWing(),1.14)+
    at(-5,-104,8,jayProfile(),-1.17)
}
function jayStand() {
  return at(31,-44,16,jayTail())+
    leg(-17,-35,-20,-17,0,-1,'@sky')+leg(18,-35,22,-17,0,1,'@sky')+
    at(-33,-63,99,jayFoldedWing(),.81)+cuff(-38,-54,110,.72)+
    at(-1,-62,3,jayBody(),.97,1)+at(31,-63,8,jayFoldedWing(),.9)+
    cuff(43,-56,38,.74)+
    pad(-19,-34,-7,.74)+pad(19,-34,5,.74)+
    at(-1,-120,-6,jayFace('listening'),-1.1)
}


function jaySpread(broad=false) {
  const fan = broad?
      'M-8-11Q15-27 38-60C50-77 63-63 54-41Q73-58 69-38Q68-32 59-26C74-33 65-11 52-7Q66-7 55 4Q45 11 31 10C23 28 6 22-3 18':
      'M-8-7Q20-22 59-54C76-68 82-54 69-35Q86-45 82-31Q81-23 68-17Q83-21 73-7Q68-1 57 1C64 5 53 13 40 13Q38 18 29 17Q25 24 13 22L-2 17'
  return layer('primaries',
    wash(fan+(broad?'Q-5 5-16-4Q-12-7-8-11Z':'Q-6 8-15 4Q-12 0-8-7Z'),'@wing')+line(fan,ink,3.15)+
    (broad?
      wash('M0-7Q32-37 40-59Q46-68 53-62C41-66 39-37 0-7','#f9f7ef')+
      wash('M53-48Q53-37 38-28Q53-35 58-40ZM61-34Q56-21 41-18Q53-19 63-27ZM58-19Q53-8 35-6Q46-3 59-12ZM-2 14Q19 20 33 6Q43 9 56-1Q52 10 29 8Q21 26-3 16',blueShadow,.65)+
      line('M54-41Q51-37 47-34M59-26Q54-22 50-21M52-7Q47-5 44-5M31 10L24 9',ink,1.75)
    : wash('M-2-7L61-54Q66-58 71-55Q67-55 56-46Q29-23-2-7','#fffdf8')+
      wash('M71-43Q67-35 53-27Q64-29 69-36ZM72-26Q68-17 51-11Q63-12 73-21ZM67-10Q60-2 43-1L57 0Q62-2 67-10ZM3 16Q23 21 28 12Q36 16 43 9Q53 10 57 6Q55 11 39 12Q34 21 14 20Z',blueShadow,.76)+
      line('M69-35Q65-32 61-30M68-17L61-15M57 1H51M40 13L36 12M29 17L26 16',ink,1.8))+
    wash('M18-8Q27-19 32-19Q30-13 18-8M22-4Q33-11 37-9Q33-5 22-4M20 1Q29-4 34-1Q30 2 20 1','#d6e6f5',.64))
}
function talon(x,y,t) {
  return layer('toes',at(x,y,t,
    path('M-4-6Q-3-2-9 3Q-12 7-7 8Q-7 13-2 11Q0 14 3 11Q8 6 6-7Z','@rubber',2.55)+
    line('M-7 8L-3 5M-2 11L1 6',ink,1.55)+
    line('M-6 5L-2 1','#d3bab1',1.15)))
}
function jayCall() {
  return at(-41,-34,-20,jayTail(),-1.25)+talon(-29,-13,-5)+talon(-6,-16,-12)+
    at(29,-43,16,jaySpread(),.8)+
    at(-11,-51,-19,jayBody(),1.12)+
    at(-23,-59,3,jaySpread(true),-.99)+
    at(16,-104,-8,jayProfile(true),1.04)
}
function jayFly() {
  return at(29,-14,-14,jayTail(),1.04)+
    at(-32,-45,1,jaySpread(),-.78)+
    at(-1,-44,24,jayBody(),1.09)+
    at(22,-53,-7,jaySpread(),1.02)+
    at(-19,-93,-3,jayFace('smiling'),-1.035)
}

function birds(pose) {
  const draw=poses[pose]
  if(!Object.hasOwn(poses,pose)) throw Error('Unknown bird pose '+pose)
  return '<g data-part="'+pose+'" stroke-linecap="round" stroke-linejoin="round">'+draw()+'</g>'
}
const poses = {
  stand, ride, pebble, plan, lunch, shirts, low, watch, class: duckClass,
  'jay-stand': jayStand, 'jay-class': jayClass, 'jay-call': jayCall, 'jay-fly': jayFly
}
module.exports=birds
module.exports.defs=defs

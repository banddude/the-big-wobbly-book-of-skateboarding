'use strict';
// Drawing units are relative to a 200-unit helmet-to-sole height.
const ink = '#59464f';
const u = id => 'url(#'+id+')';
const p = (d,fill='none',stroke=ink,width=3.2,extra='') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const f = (d,fill) => p(d,fill,'none',0);
const l = (d,c=ink,w=2) => p(d,'none',c,w);
const e = (x,y,rx,ry,fill,stroke='none',width=0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
function at(x,y,art,angle=0,sx=1,sy=sx) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${sx} ${sy})">${art}</g>`;
}
const group = (name,art) => `\n<g data-part="${name}" stroke-linecap="round" stroke-linejoin="round">${art}</g>`;
function wash(id,colors,x2='.16',y2='1') {
  const stops = colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('');
  return `<linearGradient id="${id}" x2="${x2}" y2="${y2}">${stops}</linearGradient>\n`;
}
const defs =
 wash('g-leather',['#fffaf2','#f9efdd','#e6cdb8'])+
 wash('g-sole',['#fffcf7','#fcf4e9','#ead5c9'])+
 wash('g-pad',['#9b9297','#837981','#6c626c','#554955'],'.52')+
 wash('g-strap',['#837982','#574c56','#685963'])+
 wash('g-metal',['#fbf3eb','#b5aeb2','#eee8e3','#918894'],'.93','.3')+
 wash('g-wheel',['#fffcf3','#f5eee3','#ded0c4'],'.63')+
 wash('g-grip',['#716b75','#88818a','#66606a'],'.3')+
 wash('g-maple',['#f6e0c1','#d5ad8d','#b58974'])+
 wash('g-rose',['#f9c6c7','#efa3ae','#d77e90'])+
 wash('g-lilac',['#e7d4ea','#d6bcd8','#b18eaf']);
function shoe(x,y,dir=1,scale=1,shade='g-leather'){
  return at(x,y,group('sneaker',
    p('M-22-10Q-23-17-20-23C-16-28-12-23-7-24Q-3-30 3-27L10-20C15-18 23-17 24-9Q22-1 0-2L-18-3Z',u(shade))+
    f('M-19-22Q-17-12-9-10L-18-8Q-22-13-19-22','#cfae9c')+
    l('M-17-23Q-11-19-6-23L-3-25','#fffaf4',2.8)+
    p('M-5-23Q-10-17-5-12L3-10Q6-17 11-19L5-25Q0-28-5-23Z','#ebd7c9','#a2877f',1.5)+
    l('M1-12Q6-21 13-18Q20-17 22-12','#fffcf7',2.5)+
    l('M-5-21Q-2-24 4-23M-4-17Q0-20 7-19','#9a7c71',3.4)+
    l('M-5-21Q-2-24 4-23M-4-17Q0-20 7-19','#fffcf0',1.8)+
    p('M-22-11C-13-7 9-7 24-11Q27-5 20-2C10 1-11 0-19-2Q-25-3-22-11Z',u('g-sole'),ink,2.6)+
    l('M-19-7Q-7-3 20-6','#cfb9aa',1.1)+l('M-16-17L-12-15','#fffaf0',1.5)
  ),0,dir*scale,scale);
}
function pad(x,y,angle=0,scale=1){
  let studs='';
  for(const a of [-1,1])for(const b of [-1,1])
    studs+=e(a*8.8,b*5.5,1.55,1.55,'#554a53')+e(a*8.8-.4,b*5.5-.5,.7,.65,'#c6b5b6');
  return at(x,y,group('protective-pad',
    p('M-17-3C-17-13-4-16 6-14Q19-12 17 3C16 14 7 15-4 14Q-18 13-17-3Z',u('g-strap'),ink,2.6)+
    p('M-14-3Q-11-13 0-12C10-12 15-7 14 3Q12 12 0 12Q-15 12-14-3Z',u('g-pad'),ink,1.9)+
    f('M-11-5Q-7-12 3-10Q-7-7-6 1Q-13 4-11-5','#aaa0a6')+
    l('M-7-8Q-3-10 1-9','#d7ccd0',1.3)+l('M5 9Q10 8 11 3','#50434e',1.35)+studs
  ),angle,scale);
}
// Profile of the maple laminations, trucks, urethane lips and recessed bearing shields.
function wheel(x,y,r=1){
  return at(x,y,group('wheel-and-bearing',
    p('M-1-10Q-13-11-13 0Q-13 10-2 10L2 10L3-10Z','#b1a3a0',ink,2.7)+
    e(1,0,10.3,10.45,u('g-wheel'),ink,2.6)+
    l('M-7-3Q-5-8 0-8','#fffef7',1.75)+
    e(1,0,5.6,5.8,'#d1bfb1')+e(1,0,4.5,4.6,u('g-metal'),ink,1.7)+
    p('M-1-1L1-2.3L3-1L3 1L1 2.3L-1 1Z','#645760',ink,.85)
  ),0,r);
}
function truck(x){
  return at(x,0,group('truck',
    p('M-17 6L14 6L12 12L6 14L4 21L-7 21L-9 13L-15 12Z',u('g-metal'),ink,2.3)+
    p('M-6 14L-14 17Q-18 18-15 23L2 24L7 20L3 13Z',u('g-metal'),ink,2.4)+
    l('M-4 13L3 14','#d2af84',3)+l('M-5 16L2 17','#6c5853',1.5)+
    l('M-14 19L-8 18','#fffbef',1.6)+wheel(0,22)
  ));
}
function board(x,y,angle=0,scale=1,top=false){
  const width=top?22:9;
  let bolts='';
  if(top)for(const a of [-1,1])for(const b of [-1,1])for(const j of [-1,1]){
    const cx=51*a+6*b,cy=j*4-8.5;
    bolts+=e(cx,cy,2.3,1.35,'#cbb8ac','#52454c',1)+l(`M${cx-1} ${cy-.45}l2 .7`,'#706169',.8);
  }
  return at(x,y,group('skateboard',
    at(0,0,truck(51),0,-1,1)+truck(51)+
    p('M-96-7C-96-3-86 9-67 10Q-10 11 68 10C84 10 94 0 96-6L93-11Q83-4 63-3H-64Q-81-4-92-11Z',u('g-maple'),ink,3)+
    l('M-90-3Q-83 5-66 6L65 6Q82 6 90-3','#fff0d1',1.8)+
    l('M-76 6Q-69 8-51 8M14 8L70 8','#926a5f',.9)+
    p(`M-95-7Q-94 ${-width-5}-78 ${-width-4}Q-62 ${-width}-44 ${-width}L48 ${-width}Q68 ${-width} 80 ${-width-4}Q96 ${-width-7} 95-7Q87 3 66 3L-62 3Q-88 3-95-7Z`,u('g-grip'),ink,2.7)+
    l('M-89-7Q-82-2-70-2M70 0Q85-1 92-8','#aba1a3',1.4)+
    l('M-29-5L-25-4M-23-5L-22-5M25-3L27-3','#655963',1.1)+bolts
  ),angle,scale);
}
module.exports={ink,u,p,f,l,e,at,group,wash,defs,shoe,pad,wheel,board};

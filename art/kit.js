'use strict';
// Still lifes for the safety chapter. Local units are about half the size
// of the printed reference views. The separate bottle has its mouth at -37.
const {ink, u, p, f, l, e, at, group} = require('./gear');
const shade = id => u('kt-'+id);
function glaze(id,stops,axis='x1="0%" y1="0%" x2="30%" y2="100%"') {
  const tag = axis.includes('cx=')?'radialGradient':'linearGradient';
  return '<'+tag+' id="kt-'+id+'" '+axis+'>'+stops.split(' ').map((color,i,colors)=>{
    const [code, alpha='1'] = color.split('/');
    return '<stop offset="'+i/(colors.length-1)+'" stop-color="#'+code+'" stop-opacity="'+alpha+'"/>';
  }).join('')+'</'+tag+'>';
}
const across = 'x1="0%" y1="0%" x2="100%" y2="7%"';
const bulb = 'cx="30%" cy="20%" r="83%"';
const defs = [
  glaze('shade','907589/.43 a78397/.32 b594aa/.24 b594aa/.14 a6748e/0','cx="50%" cy="50%" r="50%"'),
  glaze('mint','d2e9e3 b0d1ce a4c8c5 9bbfbd 82a4a6',across),
  glaze('rim','edf4ed c6e1da f1f6f0 96b4b4',across),
  glaze('canvas','efdbea d7bdd9 b699be a886aa',bulb),
  glaze('cord','fffef8 fff6e8 f7e9de e1cbbd'),
  glaze('leather','fffdf5 fdf7ef f4e5d6 ddbfae e8d3c8',across),
  glaze('lining','544350 7e6879 a7868e'),
  glaze('heel','917987 c8afb9 e3ccce b5929b'),
  glaze('rose','ffddda f6bfc1 eea7af d7818e',bulb),
  glaze('lip','e0909a b26f7b 8f5b6c'),
  glaze('webbing','645766 8a7882 746573 594958',across),
  glaze('patch','d7c9c7 b9acb1 a4979d 8d808e'),
  glaze('foam','9b8c95 70646c 5f505b 493c49',bulb),
  glaze('shell','bab0b2 91868f 7e727d 6c606c 584d5b',bulb),
  glaze('metal','fffaf5 d2bfc2 988891 81727f a799a1')
].join('');
const light = (d,w=1.5) => l(d,'#fff9f3',w);
const seam = (d,c='#7b6a72',w=1.25) => p(d,'none',c,w,'stroke-dasharray="3 3"');
const shadow = (x,y,rx,ry) => e(x,y,rx,ry,shade('shade'));
function rivet(x,y,s=1) {
  return at(x,y,e(0,0,4.3,4.8,'#51434d')+e(.3,.5,2.6,2.98,shade('metal'))+
    l('M-1 .1Q-1 -1 0 -1.4','#ecdddd',.82),18,s);
}

function bottle(open=true) {
  const body = p('M-11 -13 Q-16 -10 -16 -3 L-15.5 29 C-15 40 15 39 15.5 29 L16 -3 Q16 -10 11 -13 L10 -19 L-10 -19Z',shade('mint'),ink,2.65) +
    f('M-14 25 C-11 32 3 33 7 30 Q11 29 11 22 L12 -9 Q15 -5 14 2 L14 28 C13 36 -13 39 -14 25Z','#7f9fa3') +
    f('M-14 12 L-14 -4 Q-14 -9 -9 -11 Q-1 -8 11 -11 Q7 -6 -10 -8 Q-12 -4 -14 12Z','#dbeee7') +
    light('M-11 18 L-11 21 M-11 10 L-11 -2 Q-11 -5 -9 -6',1.45) +
    l('M-10 30 Q0 34 8 30','#aac5be',1.2) +
    p('M-11 -21 Q-3 -18 11 -21 L12 -14 Q6 -10 -1 -11 Q-9 -11 -12 -14Z',shade('rim'),ink,2.2) +
    light('M-9 -17 L-9 -15',1);
  const ring = l('M8 -21 C21 -25 17 -42 6 -38 Q-1 -36 -1 -25',ink,5.8) +
    l('M8 -21 C21 -25 17 -42 6 -38 Q-1 -36 -1 -25','#9c8f99',3.25) +
    l('M14 -35 Q8 -42 2 -33','#d3c5cb',.94);
  const mouth = p('M-5 -27 L-4 -36 Q0 -38 4 -36 L5 -27Z',shade('rim'),ink,2.3) +
    light('M-2 -34 L-2 -30',1.1);
  const cap = p('M-11 -26 Q-10 -30 0 -30 Q11 -30 11 -26 L11 -20 Q2 -16 -11 -20Z',shade(open?'mint':'webbing'),ink,2.45) +
    l('M-9 -26 Q0 -23 9 -26',open?'#cee6e1':'#ad9da6',1.15) +
    light('M-8 -27 L-4 -28',1.3);
  return group('water-bottle',(open?'':ring)+body+cap+(open?mouth:''));
}

function wristGuard() {
  const patch = p('M-23 -13 Q-12 -16 10 -14 Q16 -14 16 -9 L15 9 Q15 14 10 14 Q-7 12 -23 15 Q-27 15 -27 11 L-28 -7 Q-28 -12 -23 -13Z',shade('patch'),ink,2.5) +
    seam('M-24 -6 L-24 -9 Q-11 -13 11 -10 L10 10 Q-4 8 -23 11 L-23 -4') +
    light('M-23 4 L-24 -4 Q-25 -10 -19 -10 M-14 -11 L-9 -11',1.05);
  const shape='M-24 -45 Q-26 -58 2 -56 Q27 -55 29 -45 C32 -29 21 -11 25 7 C28 23 32 36 27 48 C23 59 -19 59 -25 48 C-29 38 -22 16 -22 2 C-22 -13 -26 -33 -24 -45Z';
  return group('wrist-guard',
    p(shape,shade('foam'),ink,3) +
    p('M-23 -39 Q-4 -52 28 -41 C29 -31 15 -15 18 12 L24 39 Q-3 28 -24 39 L-22 -5Z',shade('shell'),ink,2.1) +
    f('M-20 -12 L-16 -14 Q-15 2 -21 20Z','#b5a9af') +
    l('M25 -32 Q13 -6 18 15','#b6aab1',1.25) +
    l('M-21 -46 Q-13 -56 9 -52','#e4dadd',1.7) +
    p('M4 -32 Q20 -32 29 -29 L24 -6 L8 -8Z',shade('webbing'),ink,2.4) +
    p('M5 12 Q20 12 26 19 L28 40 L7 36Z',shade('webbing'),ink,2.4) +
    at(-3,-20,patch,-5) + at(-.5,25,patch,2,.98,.87) +
    e(1,45,25,9,shade('webbing'),ink,2.65) +
    e(1,45,19,4.7,shade('lining'),ink,1.5) +
    l('M-9 42 Q4 41 12 43','#4b3b45',1.4) +
    l('M-15 51 Q-10 53 3 53','#ab9aa4',1.25));
}

function helmet() {
  return group('helmet-and-buckle',
    p('M25 158 C2 117 52 53 135 43 C180 37 212 74 196 96 C187 111 164 109 148 114 C121 124 84 152 45 166Z',shade('lining')) +
    p('M25 166 C-1 136 -3 80 37 38 C82 -10 159 -4 191 48 Q219 93 187 108 C163 120 152 107 131 123 Q97 146 86 149 L79 133 Q120 109 146 101 Q190 96 184 82 Q150 59 94 95 C68 112 95 140 52 148 Q26 155 43 161 L51 165 Q35 175 25 166Z',shade('lip')) +
    f('M35 149 C72 146 118 106 146 101 L182 94 Q176 100 163 102 Q138 105 117 122 Q75 149 41 160Z','#dcbca7') +
    l('M52 148 Q84 140 128 112 Q143 103 162 102','#f9dace',2.15) +
    p('M45 144 L113 181 L103 192 Q58 177 38 159Z',shade('webbing'),ink,2.9) +
    l('M43 154 Q65 168 100 181','#9b8790',1.6) +
    p('M81 101 Q83 128 99 160 L119 183 L105 192 Q85 180 72 147 L62 115Z',shade('webbing'),ink,2.9) +
    l('M73 134 Q77 150 89 166','#a899a3',1.45) +
    p('M173 70 Q171 88 160 117 Q152 137 146 159 Q143 170 132 176 L140 194 Q154 190 161 163 L185 89Z',shade('webbing'),ink,3) +
    l('M180 87 Q164 130 158 143 M155 160 Q152 172 147 177','#a2919a',1.6) +
    p('M149 144 Q158 143 167 148 L164 160 Q156 156 145 157Z',shade('shell'),ink,2.5) +
    l('M150 147 Q154 146 160 148','#beb0b6',1.25) +
    p('M87 179 Q89 173 101 165 L109 175 Q99 180 94 187 Q89 186 87 179Z',shade('shell'),ink,2.6) +
    l('M90 179 Q92 174 100 169','#b2a4ac',1.65) +
    p('M112 173 L124 173 L126 177 L135 177 L137 173 Q148 171 147 179 L146 190 Q146 198 133 197 L132 194 L124 194 L123 198 Q109 199 109 193Z',shade('metal'),ink,2.75) +
    l('M117 178 L115 193 M141 179 L140 191',ink,3.4) +
    light('M116 175 L120 175 M122 180 L122 185',1.3) +
    p('M25 166 C-1 136 -3 80 37 38 C82 -10 159 -4 191 48 Q210 78 200 94 C200 60 134 61 90 93 C64 111 86 139 47 143 Q28 145 31 161 Q32 167 41 168 Q33 171 25 166Z',shade('rose'),ink,3.2) +
    f('M11 113 C11 27 106 -19 163 25 Q104 -4 50 37 Q16 66 11 113Z','#fff7eb') +
    f('M12 120 Q29 153 44 142 Q20 145 30 168 Q15 155 12 120Z','#d97e8c') +
    l('M38 145 C76 142 64 120 81 100 Q116 67 167 68 Q195 69 201 85','#b56c7a',1.8) +
    light('M16 75 Q21 62 25 58 M28 53 L31 48 M75 15 Q88 11 96 10',1.4) +
    rivet(44,124,1.84) +
    at(117,38,vent(),31) + at(156,33,vent(),36,.92,.86));
}
function vent() {
  return e(0,0,8.6,7.75,shade('lining'),ink,2) +
    f('M-8 2 Q-3 -8 8 -2 Q5 9 -3 7 Q-6 6 -8 2Z','#604c59') +
    l('M-6 -2 Q-2 -7 4 -5','#ad8992',1.5) +
    l('M0 9 Q7 9 10 3','#ffdfdb',1.4);
}

function guards() {
  return group('helmet-and-wrist-guards', shadow(96,194,90,15) + shadow(262,196,85,13) +
    at(299,145,wristGuard(),18) + at(231,141,wristGuard(),12) + helmet());
}

function kneepad() {
  const strap = p('M-29 -13 Q-3 -15 28 -12 Q32 -11 32 -4 L32 10 Q25 15 -30 12Z',shade('webbing'),ink,2.5) +
    p('M-35 -9 Q-34 -14 -22 -14 L9 -14 Q15 -14 15 -8 L15 6 Q16 13 9 13 L-30 13 Q-35 13 -35 7Z',shade('patch'),ink,2.7) +
    seam('M-31 7 L-31 -8 Q-7 -12 10 -9 L10 8 L-29 9') +
    l('M-32 -7 Q-32 -12 -21 -12 L-12 -12','#e8dcdc',1.2);
  const knee = 'M-36 -2 C-35 -24 -20 -36 0 -35 C23 -34 35 -20 33 3 C31 26 18 36 -4 34 C-27 33 -38 18 -36 -2Z';
  return group('knee-pad',
    p('M-32 -53 C-28 -69 22 -71 30 -56 C35 -47 30 -28 33 -14 Q36 0 32 13 C28 23 33 49 28 56 C23 66 -28 65 -33 54 Q-36 46 -33 24 Q-30 12 -33 1Z',shade('foam')) +
    l('M-27 -56 Q-16 -64 2 -63','#d5c5ca',2) +
    at(0,-45,strap) + at(0,44,strap,2,1,.96) +
    p(knee,shade('shell'),ink,3) +
    f('M-33 0 Q-33 -33 1 -33 Q-32 -30 -33 0Z','#e6e0dd') +
    f('M-28 18 Q4 39 23 15 Q31 5 30 -8 Q36 19 9 31 Q-14 38 -28 18Z','#5e505b') +
    l('M-26 -15 Q-16 -34 8 -31','#e4d9d9',1.9) +
    l('M12 -30 L15 -29 M-31 -2 L-31 3','#cfc3c6',1.5) +
    l('M4 29 Q20 29 27 11','#988995',1.15) +
    rivet(-24,-14,.98) + rivet(18,-15) + rivet(-23,14,.9) + rivet(16,16));
}

function sneaker() {
  const outer = 'M-68 14 Q-72 -17 -62 -33 Q-57 -45 -33 -42 Q-19 -40 -7 -45 C10 -50 21 -41 28 -36 Q41 -27 47 -21 C64 -20 75 -6 72 12 Q58 30 24 29 Q-59 30 -68 14Z';
  const sole = 'M-68 14 Q-64 20 -30 21 Q8 24 24 23 Q58 23 72 3 Q76 10 76 20 C74 35 48 43 17 43 L-54 43 Q-67 42 -69 36 Q-72 26 -68 14Z';
  function cord(d,width=5.5) {
    return l(d,'#765e6d',width+3.4) + l(d,'#f7e6d8',width) +
      at(0,-1,l(d,'#fffbef',width*.56));
  }
  return group('canvas-sneaker',
    p(outer,shade('canvas'),ink,3) +
    f('M-67 4 Q-61 -28 -53 -30 Q-59 -14 -52 15 Q-39 23 23 14 L36 28 L-55 27 L-67 18Z','#b99cbd') +
    p('M-63 -27 Q-56 -48 -31 -43 Q-18 -40 -2 -45 L3 -33 Q-18 -28 -27 -19 Q-52 -6 -63 -27Z',shade('cord'),'#806172',2.1) +
    p('M-53 -30 Q-54 -40 -34 -37 Q-25 -35 -10 -37 Q-19 -28 -29 -24 Q-48 -17 -53 -30Z',shade('heel'),'#987a8d',1.4) +
    f('M-52 -31 Q-44 -39 -26 -34 L-17 -35 Q-31 -21 -40 -24 Q-51 -23 -52 -31Z',shade('lining')) +
    light('M-60 -29 Q-58 -39 -45 -41 M-39 -41 L-35 -41',1.8) +
    p('M-4 -35 Q-1 -51 14 -46 Q27 -44 32 -34 L49 -19 L26 -7 Q16 -31 -4 -35Z',shade('canvas'),'#896d84',2.2) +
    f('M-14 -31 Q-2 -33 8 -26 L29 -4 L20 21 L3 21 L7 0 L-14 -19Z','#dfc5e0') +
    l('M-62 -18 Q-43 -7 -41 19 M-7 -21 Q6 -14 21 -1 Q17 6 18 21','#9d7f97',1.8) +
    seam('M-64 -14 Q-49 -5 -45 17 M-10 -17 Q8 -4 16 1 L14 17','#b092aa',1.1) +
    p('M21 26 Q22 3 38 -12 C50 -23 63 -21 70 -6 Q74 2 72 11 Q60 25 21 26Z',shade('cord'),'#725b6a',2.45) +
    light('M26 11 Q31 -3 45 -12 Q53 -17 58 -14',2.2) +
    l('M29 18 Q43 21 61 10','#dcc8bf',1.5) +
    p(sole,shade('leather'),ink,3.1) +
    l('M-67 22 Q-63 28 -35 28 L30 29 Q62 27 73 12','#c5a8a1',1.95) +
    light('M-65 31 Q-64 34 -51 35 L-28 35 M-17 36 L-10 36 M52 32 Q64 28 69 22',1.6) +
    f('M-67 34 Q-55 42 27 38 Q54 37 71 24 Q61 40 26 41 L-53 41 Q-63 41 -67 34Z','#dcc5b7') +
    rivet(3,-13,1.05) + rivet(15,-5) + rivet(26,0) +
    cord('M1 -13 Q9 -29 23 -29') + cord('M14 -6 Q20 -20 34 -22') + cord('M25 0 Q31 -12 44 -15') +
    cord('M-5 -26 Q10 -32 22 -22',4.9) +
    cord('M-6 -28 C-8 -56 35 -48 24 -36 Q14 -42 -6 -28',5.4) +
    cord('M-6 -31 C-29 -27 -29 4 -15 -8 Q-7 -16 -6 -31',5.9) +
    cord('M-5 -31 Q1 -26 -3 -10',4.6) +
    p('M-14 -32 Q-10 -41 -3 -38 Q4 -37 4 -30 Q4 -25 -4 -24 Q-6 -31 -14 -32Z',shade('cord'),'#775d6d',1.9) +
    light('M-10 -34 Q-5 -39 0 -33',1.5));
}
function shoes() {
  return group('sneakers-knee-pads-and-water',
    shadow(225,152,66,16) + shadow(144,168,81,21) +
    shadow(85,191,91,22) + shadow(312,188,48,14) +
    at(180,70,kneepad(),9) + at(244,91,kneepad(),10) +
    at(133,125,sneaker(),13,.95) + at(80,153,sneaker(),14) +
    at(312,117,bottle(false),0,1.84,2));
}
module.exports = {defs, guards, shoes, bottle};

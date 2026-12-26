// Kitty and Squirrel. All coordinates are local to the skull or tail root.
// The shapes are ink, washes and edge lights, drawn in that order within
// each component where possible. All marks are ordinary SVG geometry.
'use strict';

const ink = '#59464f';
const wash = name => 'url(#fr-' + name + ')';
function paint(id, stops, focus) {
  const tag = focus ? 'radialGradient' : 'linearGradient';
  const axis = focus ? 'cx="' + focus[0] + '%" cy="' + focus[1] + '%" r="' + focus[2] + '%"' : 'x1="22%" y1="0%" x2="52%" y2="100%"';
  return '<' + tag + ' id="fr-' + id + '" ' + axis + '>' + stops.map((pair, i) => {
    const [color, opacity = 1] = pair.split('/');
    return '<stop offset="' + i / (stops.length-1) + '" stop-color="#' + color + '" stop-opacity="' + opacity + '"/>';
  }).join('') + '</' + tag + '>';
}

const defs = [
  paint('lilac', ['f0def2','dbc4e0','c6aacf','ae94b8'], [34,21,85]),
  paint('sky', ['deeaf7','bcd1e7','a5bad4','829ab5'], [34,21,85]),
  paint('tabby', ['fff6e9','fff1dd','f9e8d7','e3c2b4'], [49,49,59]),
  paint('ginger', ['f4d6ad','ebc39f','dca884','bc856e'], [35,27,80]),
  paint('tip', ['fffaf1','fff0de','fae3cc','e2b699'], [50,39,75]),
  paint('stripe', ['d6a77e/.7','e6bc9b/.82','e3b59a/.64','ac786d/.44']),
  paint('bib', ['fffaf3','fff4e6','f9e8d6','efd4c1'], [45,41,74]),
  paint('ear', ['f6c8b9','f8ccc0','e8a19e'], [58,62,72]),
  paint('eye', ['664f58','503c45','44323c'], [45,75,72]),
  paint('muzzle', ['fffdf6/.88','fffdf7/.66','fffbef/0'], [50,50,50]),
  paint('blush', ['f8adaf/.85','f9b4b6/.78','f8b9b9/.72','f9b7b9/.3'], [49,50,52]),
  paint('rose', ['f9d1c0','ea9996','c27e7b']),
  paint('mouth', ['643b48','9b545e','bf7680']),
  paint('tongue', ['ffb2b3','f798a1','e3838b']),
  paint('lining', ['493640','62545f','45333b']),
  paint('belt', ['60515b','92848e','655963']),
  paint('plate', ['ab9fa3','867b86','6d616e','534450'], [35,22,85]),
  paint('water', ['fffdfa','e3f3f6','b1d0dd','93b4cb'], [35,47,65]),
  paint('under', ['9f6c65/.45','aa746b/.22','c2897e/.08']),
  paint('gleam', ['ffffff/.94','fffefa/.7','fffaf8/.05'])
].join('');
const group = (inside,transform = '') => '<g' + (transform ? ' transform="' + transform + '"' : '') + ' stroke-linejoin="round" stroke-linecap="round">' + inside + '</g>';
const at = (x,y,body,sx=1,sy=sx,r=0) => group(body, 'translate('+ x +' '+y+') rotate('+r+') scale('+sx+' '+sy+')');
const style = (fill,width,stroke,opacity) => ' fill="' + fill + '" stroke="' + (width ? stroke : 'none') + '"' + (width ? ' stroke-width="'+width+'"' : '') + (opacity !== 1 ? ' opacity="'+opacity+'"' : '');
const path = (d,f=ink,w=0,c=ink,a=1) => '<path d="'+d+'"'+style(f,w,c,a)+'/>';
const line = (d,w=2,c=ink,a=1) => path(d,'none',w,c,a);
const oval = (x,y,rx,ry,f,w=0,c=ink,a=1) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+style(f,w,c,a)+'/>';
const shine = (d,w=1.6,a=.79) => line(d,w,'#fffdf8',a);
const edge = d => line(d,3.25);

function squirrelTail() {
  const outside = 'M7 -36 C-9 -44 5 -74 -15 -94 C-35 -114 -73 -107 -88 -82 C-99 -64 -96 -41 -79 -32 C-70 -27 -59 -28 -53 -31 C-55 -3 -29 13 -3 7 Q8 4 10 -2';
  return group(
    path(outside+'Z',wash('ginger')) +
    path('M-90 -54 C-96 -85 -67 -106 -40 -103 C-28 -102 -20 -97 -16 -92 C-48 -110 -85 -82 -90 -54Z','#fff0d5',0,ink,.65) +
    path('M-42 -57 Q-31 -43 -37 -28 Q-38 -3 -11 8 C-39 11 -57 -10 -51 -34 C-48 -37 -41 -47 -42 -57Z',wash('tip')) +
    path('M-46 -52 C-40 -77 -80 -68 -63 -48 C-68 -66 -43 -62 -46 -52Z','#b07662',0,ink,.35) +
    path('M-92 -60 C-87 -45 -79 -36 -64 -37 Q-49 -38 -43 -51 C-41 -38 -53 -30 -65 -30 C-77 -30 -89 -39 -92 -60Z','#a16461',0,ink,.32) +
    path('M-42 -54 C-38 -33 -48 -28 -43 -18 C-37 -7 -23 -3 -11 -3 Q-22 -21 -18 -36 C-14 -54 -16 -73 -22 -81 Q-11 -66 -10 -48 L7 -31 L5 3 Q-31 17 -48 -12 Q-55 -23 -52 -32 C-46 -37 -41 -44 -42 -54Z','#9b5856',0,ink,.23) +
    path('M-55 -50 C-60 -43 -69 -51 -65 -60 C-59 -72 -42 -70 -39 -56 Q-36 -46 -40 -36 Q-35 -51 -42 -61 C-49 -73 -65 -69 -67 -58 Q-68 -45 -55 -50Z','#fff1d1',0,ink,.45) +
    shine('M-88 -74 Q-78 -98 -51 -101 C-44 -102 -37 -101 -32 -99',2.8) +
    shine('M-90 -68 L-90.5 -66 M-28 -98 L-26 -97',2,.57) +
    shine('M-47 -31 Q-47 -21 -43 -16',1.8,.62) +
    line('M-30 -26 Q-30 -20 -26 -16 M-27 -24 L-25 -20',1.5,'#a5615c',.29) +
    edge(outside+' Q13 -21 7 -36Z') +
    path('M-54 -32 C-43 -36 -38 -52 -45 -61 C-54 -72 -69 -63 -64 -53 Q-61 -47 -55 -51 C-54 -47 -64 -44 -67 -52 C-73 -65 -54 -77 -43 -64 C-34 -54 -40 -33 -54 -29Z')
  );
}

function catTail(kind = 'curl') {
  let contour, bands, shade, glint;
  if (kind === 'gear') {
    contour = 'M21 -17 C-43 1 14 -77 -17 -112 C-26 -124 -48 -130 -58 -119 C-68 -108 -57 -95 -46 -98 C-29 -100 -40 -67 -40 -56 C-44 -33 -46 8 0 9 Q15 10 23 5Z';
    bands = [
      'M-52 -97 Q-57 -111 -41 -124 L-31 -121 Q-44 -110 -41 -97Z',
      'M-37 -84 Q-26 -99 -9 -97 L-7 -85 Q-25 -87 -36 -73Z',
      'M-40 -57 Q-29 -68 -14 -64 L-16 -52 Q-26 -58 -42 -46Z',
      'M-42 -28 Q-29 -38 -16 -35 L-16 -24 Q-27 -27 -39 -16Z',
      'M-25 3 Q-27 -8 -13 -20 L-6 -15 Q-16 -1 -12 8Z'
    ];
    shade = 'M-53 -106 C-25 -116 -25 -80 -31 -58 C-41 -17 -18 4 21 -4 L22 5 Q12 9 2 8 C-41 7 -45 -25 -39 -54 C-34 -88 -33 -99 -48 -98 Q-59 -97 -60 -111 Q-56 -106 -53 -106Z';
    glint = 'M-58 -114 Q-55 -124 -42 -121 Q-20 -120 -14 -98 M-11 -90 Q-9 -74 -14 -56';
  } else if (kind === 'measure') {
    contour = 'M4 -15 C-38 -4 -81 -19 -98 -16 C-122 -12 -118 13 -97 12 C-66 11 -29 14 5 8Z';
    bands = ['M-91 -16 Q-99 -3 -91 12 L-81 12 Q-89 -1 -81 -15Z','M-70 -14 Q-76 -1 -70 12 L-59 12 Q-65 -2 -59 -12Z','M-48 -11 Q-54 0 -48 12 L-37 12 Q-43 -1 -37 -11Z','M-25 -11 Q-30 -1 -25 11 L-15 10 Q-19 -2 -15 -12Z'];
    shade = 'M-114 -2 Q-109 4 -98 5 Q-40 8 4 1 L4 9 Q-38 14 -97 12 Q-113 12 -114 -2Z';
    glint = 'M-110 -4 Q-107 -13 -96 -13 Q-86 -13 -71 -11 M-64 -10 Q-48 -8 -33 -8';
  } else {
    contour = 'M5 -16 C-23 -13 -7 -48 -32 -61 C-51 -72 -79 -59 -78 -42 Q-77 -32 -67 -30 Q-60 -29 -54 -37 C-44 -50 -41 -32 -40 -24 C-36 4 -16 10 3 8 Q9 3 5 -16Z';
    bands = [
      'M-62 -31 Q-75 -47 -64 -61 L-53 -64 Q-64 -51 -53 -38Z',
      'M-42 -38 Q-39 -55 -23 -54 L-17 -43 Q-32 -43 -40 -29Z',
      'M-38 -18 Q-27 -29 -14 -27 L-10 -18 Q-24 -19 -33 -7Z',
      'M-22 2 Q-20 -11 -8 -17 L1 -15 Q-13 -5 -11 7Z'
    ];
    shade = 'M-78 -44 Q-66 -33 -59 -45 Q-46 -61 -35 -46 C-26 -33 -32 -1 5 0 L3 8 Q-34 11 -40 -25 C-43 -43 -47 -47 -56 -35 Q-72 -21 -78 -44Z';
    glint = 'M-74 -45 C-71 -59 -50 -66 -36 -59 M-31 -56 Q-25 -53 -22 -47';
  }
  return group(path(contour,wash('tip')) + bands.map(d=>path(d,wash('stripe'))).join('') +
    path(shade,'#a56f60',0,ink,.21) + shine(glint,2.7) + edge(contour));
}

const blink = {
  grin: 'M-7 2 C-5 -7 5 -8 7 1 C7 3 6 3 5 2 Q0 -3 -5 3 Q-8 5 -7 2Z',
  rest: 'M-8 -2 Q0 4 6 -3 Q8 -4 8 -2 C5 5 -5 7 -9 -1 Q-10 -3 -8 -2Z',
  sad: 'M-8 -2 Q0 -2 6 -8 Q9 -9 8 -2 C7 9 -7 9 -9 0 Q-9 -2 -8 -2Z'
};
function tears(short) {
  return short ?
    path('M-2 -2 C-3 2 -9 9 -3 10 C2 11 2 3 -2 -2Z',wash('water'),1.5,'#7aa2c3') + shine('M-3 3 L-4 6',1.4) :
    path('M-5 1 C-5 -3 5 -4 5 1 C5 3 2 3 3 6 C7 15 -6 15 -4 7 Q-2 4 -4 3 Q-5 2 -5 1Z',wash('water'),1.3,'#90aabc') +
    shine('M-3 1 Q-2 0 1 0 M-1 6 L-2 9',1.8);
}
function eye(mood,flipped) {
  let art = '';
  if (blink[mood]) art += path(blink[mood],wash('eye'),.5);
  else {
    art += oval(0,0,6.7,8.5,wash('eye'),.8,'#49343e');
    art += path('M-5 3 Q0 8 5 3 Q0 11 -5 3Z','#83646c',0,ink,.72);
    art += oval(flipped ? 2.4 : -2.4,-4,1.35,1.35,'#fffaf0');
    if (mood==='cry') art += at(0,8,tears(false));
  }
  if (mood==='sad' && !flipped) art += at(0,6,tears(true));
  if (['nervous','cry','measure','sad','oops','focused','unsure'].includes(mood))
    art += path('M-7 -14 Q-1 -15 3 -21 Q5 -23 5 -20 Q2 -13 -6 -12 Q-8 -12 -7 -14Z',ink);
  if (mood==='happy') art += line('M-4 -18 Q-1 -20 2 -20',1.6,ink,.85);
  return art;
}

function mouth(mood,cat) {
  let lip = '';
  if (['happy','grin','unsure'].includes(mood)) {
    lip = path('M-6 5 Q0 5 0 3 Q3 6 6 5 C6 11 4 16 0 16 C-5 16 -6 10 -6 5Z',wash('mouth'),2.2) +
      path('M-4.5 10 Q-1 8 4.5 10 C3 16 -3 16 -4.5 10Z',wash('tongue')) +
      line('M-2 11 Q-1 10 1 11',1,'#ffd6cc');
  }
  if (mood==='sip') lip += line('M0 2 L0 6 M-6 5 Q-3 8 0 6 Q3 8 6 5',2.1) + oval(0,8,3.9,2.9,wash('mouth'),1.6);
  else if (mood==='oops') lip += oval(0,10,3.1,4.7,wash('mouth'),2.1) + oval(0,11.4,1.7,2.4,'#f6b1b3');
  else if (['measure','sad','cry','nervous'].includes(mood))
    lip += line('M0 2 Q1 4 0 6 M-4 8 Q0 4 4 8.5',2.2);
  else lip += line('M0 2 L0 3 M-8 4 Q-7 8 -3 6 Q0 5 0 3 Q1 6 4 6 Q7 7 8 4',2.35);
  return lip +
    path('M-4 0 C-5 -3 4 -4 4 0 Q4 1 1 2.5 Q-1 3 -4 0Z',cat ? wash('rose') : wash('eye'),1.2,cat?'#b57875':ink) +
    line('M-2 -1 Q-1 -1.5 1 -1',1.1,'#fff1eb',cat ? .84 : .56);
}

function features(mood,cat,turned) {
  const high = mood==='oops';
  const x = turned ? (mood==='measure'?26:21) : 0;
  const y = high ? 17 : 21.5;
  let art = oval(x,y+3,24,17,wash('muzzle'));
  for (const sign of [-1,1]) {
    const far = turned && sign===1;
    const cx = far ? 52 : turned ? -16 : sign*(high ? 36 : 33);
    const ex = far ? (mood==='measure'?46:43) : turned ? x-25 : sign*23;
    art += oval(cx,y+7,far ? 6.4 : 8.3,7.5,wash('blush'));
    art += at(cx,y+7,line('M-3 1 L-2 -1.5 M1 1 L2 -1',1.25,'#fff1db',.73),far ? .7 : 1,1);
    art += at(ex,y-3.5,eye(mood,sign>0),-sign*(far ? .84 : 1),far ? .95 : 1);
    if (cat) {
      const whiskers = path('M0 -3 C-3 -4 -14 -5 -20 -2 Q-22 -2 -20 -1 C-12 -2 -7 -3 0 -1 Q2 -1 0 -3Z M0 2 Q-7 2 -17 7 Q-19 9 -16 9 Q-9 5 0 4 Q2 3 0 2Z M-1 7 Q-7 9 -12 14 Q-12 16 -10 15 Q-4 10 0 9 Q2 8 -1 7Z');
      art += at(far?54:turned?-27:sign*44,y+1,whiskers,-sign*(far ? .8 : high ? .9 : 1),.89,far?12:0);
    }
  }
  return art + at(x,y,mouth(mood,cat));
}

// A millimetre of foam shows below the coloured shell. The little recessed
// vents have a bevel on the lower lip and a dark hollow on their upper side.
function vent(x,y,angle=0,size=1) {
  return at(x,y,
    line('M-4 3 Q-1 7 4 4',1.4,'#fffaf3',.58) +
    oval(0,0,5.5,4.7,wash('eye'),1.45) +
    path('M-4 1 C-3 -3 1 -4 4 -1 Q0 -2 -4 2Z','#b99ca2',0,ink,.56),
    size,size,angle);
}
function ear(x,y,flip=1,scale=1,rotation=0,rear=false) {
  return at(x,y,
    path('M-9 18 C-15 9 -17 -9 -12 -14 Q-5 -20 13 -9 L19 -6 Q0 3 -9 18Z',wash('tip')) +
    (!rear ? path('M-7 13 C-10 5 -11 -6 -9 -8 Q-5 -11 8 -3 Q-1 4 -7 13Z',wash('ear')) +
      path('M-9 -8 Q-4 -11 8 -3 L6 -1 Q-3 -7 -9 -8Z','#af745e',0,ink,.38) : '') +
    shine('M-11 1 Q-14 -13 -7 -13 Q-4 -13 -1 -12',1.8) +
    line('M-9 18 C-15 9 -17 -9 -12 -14 Q-5 -20 13 -9',3.15) +
    line('M-8 17 Q2 1 15 -8',1.25,'#a17f91',.6),
    flip*scale,scale,rotation);
}

const frontCap = 'M-61 6 C-62 -25 -36 -53 -2 -53 C35 -54 62 -24 61 5 Q61 22 54 22 C48 22 49 14 46 7 C40 -8 20 -14 1 -14 C-22 -14 -43 -6 -47 9 C-49 17 -48 22 -55 22 Q-61 22 -61 6Z';
const sideCap = 'M-61 2 C-60 -33 -29 -57 7 -53 C36 -50 61 -25 60 1 Q60 8 57 11 C57 -6 46 -14 26 -15 C4 -16 -29 -9 -36 7 Q-38 11 -39 18 Q-41 23 -48 23 Q-60 25 -61 2Z';

function helmet(cat,turned,empty=false) {
  const cap = turned ? sideCap : frontCap;
  const glint = turned ?
    'M-57 6 C-59 -24 -29 -53 6 -50 Q35 -48 50 -24 C30 -45 12 -48 -5 -47 C-33 -45 -55 -20 -57 6Z' :
    'M-58 2 C-55 -30 -30 -50 -1 -50 Q32 -51 50 -24 C39 -36 16 -48 0 -47 C-31 -46 -51 -25 -58 2Z';
  const rim = turned ?
    'M-59 3 Q-57 23 -47 18 C-40 15 -46 8 -34 -3 C-22 -15 5 -21 29 -20 Q55 -19 59 1 L57 10 Q55 -13 29 -14 C7 -16 -27 -8 -35 6 C-40 14 -35 24 -49 23 Q-59 21 -59 3Z' :
    'M-60 2 Q-55 26 -51 12 C-47 -12 -24 -19 1 -19 C30 -19 46 -9 50 7 Q55 25 60 3 Q59 21 54 22 C49 23 49 16 46 7 C38 -11 16 -14 1 -14 Q-43 -14 -47 9 C-51 33 -61 19 -60 2Z';
  let art = path(cap,wash(cat?'lilac':'sky')) +
    path(glint,wash('gleam')) +
    path(rim,cat?'#835e93':'#47618e',0,ink,.41) +
    path(turned?'M32 -41 Q54 -25 54 -7 L59 -1 Q56 -28 32 -41Z':'M34 -40 Q55 -20 52 7 Q57 22 60 1 Q58 -25 34 -40Z','#796082',0,ink,.2) +
    edge(cap) +
    (turned ? vent(5,-32,30) + vent(32,-31,39,.91) + vent(-50,8,76,.85)
      : vent(-16,-32,-37) + vent(15,-32,32) + vent(-54,8,-78,.75) + vent(54,8,78,.75));
  if (cat) {
    if(turned) art = ear(41,-36,-1,.88,7) + art + (empty?'':ear(-40,-31,1,.99,-8));
    else art += ear(-43,-38,1,.9,-4)+ear(43,-38,-1,.9,4);
  }
  return art;
}

function strap(turned) {
  if (!turned) return path('M-57 8 Q-59 41 -17 51 Q-46 38 -46 3Z',wash('belt'),2.65) +
    line('M-51 21 Q-49 30 -37 39',1.55,'#bbadb2') +
    path('M-47 35 L-42 31 L-36 38 L-39 42Z',wash('plate'),1.85);
  return path('M-53 9 Q-53 43 -17 49 L-10 50 Q-35 34 -40 6Z',wash('belt'),2.7) +
    path('M-51 14 Q-47 35 -26 45 Q-45 33 -47 12Z','#bfb3b5',0,ink,.37) +
    path('M-43 32 Q-41 28 -34 27 Q-31 31 -27 34 L-35 40Z',wash('plate'),1.8) +
    shine('M-40 32 L-36 30',1,.55);
}
function face(cat,turned) {
  const outline = turned ?
    'M-51 4 Q-53 -36 8 -37 Q55 -36 58 8 C60 18 65 30 52 40 C34 56 -8 60 -33 43 Q-50 31 -51 4Z' :
    'M-52 5 C-48 -25 -26 -36 0 -36 C33 -36 51 -20 52 7 Q58 28 43 40 C25 57 -21 59 -43 40 Q-58 28 -52 5Z';
  let art = path(outline,wash(cat?'tabby':'ginger'));
  if (cat) {
    const markings = path('M-15 -22 Q-13 -4 -6 1 Q-2 3 -5 -19Z M-2 -21 Q-1 3 3 3 Q7 4 7 -22Z M10 -22 Q10 -2 13 0 Q17 1 19 -24Z',wash('stripe'));
    art += turned ? at(19,-1,markings,.86,1,-7) : markings;
  } else {
    art += path(turned?
      'M-31 27 Q-30 2 -6 0 C9 -1 13 20 21 21 C25 21 29 0 42 0 Q56 -1 59 14 C66 60 -19 64 -40 37 Q-39 29 -31 27Z' :
      'M-50 23 Q-48 1 -27 0 C-8 -1 -8 21 0 21 C8 21 9 0 26 0 Q48 0 51 23 C48 64 -49 64 -50 23Z',wash('bib'));
  }
  art += path(turned?
    'M-44 8 C-32 -12 20 -18 42 -13 Q55 -10 57 7 Q48 -9 29 -8 C4 -9 -21 -2 -30 12 Q-34 18 -33 26Z':
    'M-52 5 Q-44 -19 0 -20 Q45 -19 52 6 L50 21 Q45 -7 0 -8 Q-43 -8 -50 21Z',wash('under'));
  art += path(turned?
    'M-44 9 C-38 44 -8 50 9 49 Q48 47 60 26 Q52 52 9 53 Q-36 57 -49 23Z':
    'M-51 13 C-46 57 44 60 52 14 Q52 48 13 52 Q-45 59 -51 13Z','#aa756f',0,ink,.18);
  return art + edge(outline);
}

function mistakenPad() {
  return path('M-25 -25 Q-24 -42 -12 -44 Q5 -49 18 -43 Q24 -39 24 -27 Q1 -21 -25 -25Z',wash('belt'),2.7) +
    path('M-19 -38 Q-15 -54 1 -53 Q21 -53 20 -38 Q20 -27 0 -28 Q-22 -27 -19 -38Z',wash('plate'),2.7) +
    path('M-15 -38 Q-15 -48 3 -49 Q-11 -44 -11 -38 Q-12 -36 -15 -38Z','#bcb0b2') +
    shine('M-12 -45 Q-7 -50 7 -49') +
    line('M-16 -34 Q-3 -28 12 -34',1.2,'#584853',.5) +
    oval(-9,-38,1.7,1.65,'#dcd0cc',1.05) + oval(8,-38,1.7,1.65,'#dcd0cc',1.05);
}

function oops() {
  const head = 'M-57 9 Q-55 -5 -60 -23 Q-64 -40 -55 -42 Q-44 -45 -29 -34 Q-2 -44 26 -34 Q43 -45 55 -42 Q63 -40 59 -21 L56 3 Q63 23 52 34 Q45 41 49 45 L40 44 Q27 54 2 54 Q-34 54 -49 41 L-56 40 L-53 36 Q-61 28 -57 9Z';
  const inner = path('M-54 -34 Q-46 -33 -37 -26 Q-47 -19 -52 -8 Q-58 -27 -54 -34Z',wash('ear')) +
    line('M-54 -34 Q-45 -34 -37 -26',1.25,'#c17f75',.63) +
    line('M-54 -6 Q-46 -25 -29 -34',2.4,ink,.8) +
    shine('M-58 -26 Q-60 -44 -43 -37',2.1);
  return path(head,wash('tabby'),3.25) + inner + at(0,0,inner,-1,1) +
    path('M-21 -35 Q-18 -16 -9 -12 Q-4 -11 -10 -36Z M-5 -37 Q-2 -10 3 -9 Q8 -8 7 -37Z M11 -36 Q11 -15 15 -12 Q20 -11 21 -35Z',wash('stripe')) +
    path('M-56 20 C-46 55 43 58 56 18 L48 37 L46 43 L39 42 C15 59 -50 56 -56 20Z','#b98068',0,ink,.18) +
    oval(1,-27,23,6,'#895e5f',0,ink,.17) + mistakenPad() + features('oops',true,false);
}

function back(cat,turned) {
  if (turned && cat) {
    const side = 'M-60 14 C-70 -23 -38 -55 0 -51 Q42 -50 54 -14 Q56 -10 50 -7 Q36 4 38 18 Q23 39 -23 42 Q-52 42 -60 14Z';
    const groove = path('M0 0 Q-8 -19 7 -34 C-1 -17 8 -4 4 0 Q3 3 0 0Z','#886688') + shine('M-3 -4 Q-6 -19 4 -31',1.25,.7);
    return path('M-47 12 Q-44 59 17 52 Q68 49 61 17 Q56 -4 48 -13Z',wash('tabby'),3.25) +
      path('M-53 15 Q-42 64 48 45 Q37 29 50 -10 L-50 -13Z',wash('belt'),2.75) +
      path('M29 17 Q26 31 39 46 L48 44 Q38 30 43 9Z',wash('belt'),2.3) +
      ear(-39,-37,1,.83,-6,true) +
      path(side,wash('lilac'),3.25) +
      path('M-57 10 Q-38 42 -9 37 Q21 34 37 18 Q14 51 -40 36 Q-54 30 -57 10Z','#95739b',0,ink,.41) +
      shine('M-58 3 C-60 -17 -41 -44 -13 -46',2.75) +
      at(-33,-8,groove,1,1,18) + at(-14,-10,groove,1,1,16) +
      ear(25,-40,-1,1,13,true) + vent(24,20,-88,.88);
  }
  const cap = 'M-61 6 C-60 -26 -33 -53 -1 -53 C35 -53 63 -25 61 9 Q61 38 5 40 Q-62 40 -61 6Z';
  return path('M-56 11 Q-59 54 2 53 Q57 54 57 12Z',wash('lining'),3.25) +
    path('M-49 22 Q-43 53 12 48 Q-3 54 -33 46 Q-48 41 -49 22Z','#96848d') +
    (cat ? ear(-42,-37,1,.96,-6,true)+ear(42,-37,-1,.96,6,true) : '') +
    path(cap,wash(cat?'lilac':'sky'),3.25) +
    shine('M-57 4 Q-54 -42 -9 -49 Q8 -51 22 -45',2.8) +
    path('M-58 6 Q-55 31 -3 32 Q49 32 57 -2 Q65 38 1 38 Q-56 37 -58 6Z',cat?'#95699d':'#577696',0,ink,.27) +
    vent(-47,12,71,.8) + vent(-32,19,62,.86) + vent(49,11,-67,.8);
}

function emptyHelmet() {
  return group(
    path('M-56 4 Q-37 78 29 56 Q52 46 56 4 L47 -18 L5 -24 L-32 -14Z',wash('lining'),3.25) +
    path('M-40 7 Q-30 68 24 51 Q44 45 47 4 Q41 -17 6 -7 Q-28 -6 -40 7Z',wash('plate'),2.6) +
    line('M-27 14 Q-16 2 13 0',1.5,'#c8afb8',.54) +
    path('M-44 20 Q-47 76 -16 76 Q20 80 32 51 L23 54 Q7 74 -16 69 Q-38 69 -35 17Z',wash('belt'),2.75) +
    path('M-23 65 Q-17 68 -10 67 L-10 78 L-22 79Z',wash('plate'),2) +
    line('M-19 70 L-14 71',1.3,'#e2ccd1') +
    helmet(true,true),
    'translate(-12 -20) rotate(-24) scale(.77)');
}

function portrait(cat,mood,turn) {
  if (mood==='oops' && cat) return group(oops());
  const turned = !!turn || mood==='measure';
  const tuft = cat && turned ? path('M-46 17 Q-46 27 -54 32 L-47 34 L-49 38 Q-38 40 -30 36Z',wash('tip'),2.8) : '';
  const art = mood==='back' ? back(cat,turned) :
    tuft + face(cat,turned) + strap(turned) + (turned?'':at(0,0,strap(false),-1,1)) +
    helmet(cat,turned) + features(mood,cat,turned);
  return group(art,turn < 0 ? 'scale(-1 1)' : '');
}

const kitty = (mood='happy',turn=0) => '<g data-part="kitty-head">' + portrait(true,mood,turn) + '</g>';
const squirrel = (mood='happy',turn=0) => '<g data-part="squirrel-head">' + portrait(false,mood,turn) + '</g>';
module.exports = {defs, kitty, squirrel, catTail, squirrelTail, emptyHelmet};

'use strict';
const {at,p,f,ink,l,e,u,group}=require('./gear');
const {body,arm,paw,displayDeck,rear}=require('./players');
const {bench,shadow}=require('./park');
const birds=require('./birds'), turtle=require('./turtle');
// Chalk capitals on a ten-unit grid. Slightly irregular baselines and widths.
const alphabet={
  T:'M0 0Q4 .3 9 0M4.5 0L4 12',H:'M0 0L0 12M.3 6L8 5M8 0L8.2 12',
  E:'M8 0L0 .2L.2 12L8 12M1 6L6 6',A:'M0 12L4 0L8.6 12M1.5 8L7 8',
  N:'M0 12L0 0L8 12L8 0',O:'M5 0C-2-1-2 13 5 12C11 13 11 0 5 0Z',
  M:'M0 12L.5 0L5 8L9.5 0L10 12',Y:'M0 0L4.5 6L9 0M4.5 6V12',
  F:'M0 12Q.4 8 0 0H8M0 5.5L6 5.4',S:'M8 1C1-3-4 5 4 6C13 7 7 15 0 11',
  K:'M0 0V12M8 0L.3 7.4M3 5L8 12',B:'M0 12L0 0C11-2 10 6 .4 6C11 5 11 13 0 12Z',
  R:'M0 12L0 0C11-1 10 7 .5 7M4 7L8 12',D:'M0 12V0C12-1 11 13 0 12Z'
};
function caps(words,y,scale,center=410){
  const chalk=[...words].map((c,i)=>c===' '?'':at(i*13,(i%4-1.5)*.2,
    l(alphabet[c],'#fffbe2',1.95),[1,-3,2,0,-1][i%5])).join('');
  return at(center-(words.length*13-4)*scale/2,y,chalk,0,scale);
}
function lesson(){
  const sign=p('M227 10Q227 0 239 0H580Q593 0 593 11V171Q593 179 581 179H239Q227 179 227 168Z',u('pk-wood'),ink,3.5)+
    p('M241 13H579V161H241Z',u('pk-chalk'),ink,2.6)+
    l('M253 7H561M235 13V65','#fff3cf',2)+l('M244 164H574','#af7862',1.7)+
    caps('THE ANATOMY',32,1.85)+caps('OF A',71,1.68)+caps('SKATEBOARD',109,1.78,425)+
    l('M457 158h29','#ffecda',5)+l('M492 158h15','#f2a8af',5);
  const teacher=body('B','teacher',{turn:1,angle:-6,ears:-8,arms:[[-22,-73,-66,-60,-87,-89],[29,-79,53,-72,72,-99]]});
  const helper=body('S','teacher',{turn:-1,angle:8,tailAt:[28,-43,6,-1],arms:[[-23,-80,-46,-68,-63,-79],[29,-72,49,-68,50,-43]]});
  const pointer=l('M603 154L523 83',ink,9)+l('M603 154L523 83','#eabb90',4.9)+l('M595 146L527 86','#fff3d4',1.45);
  const desk=p('M236 232L236 340L255 340L255 320L413 320V341H431V232Z',u('pk-wood'),ink,3.4)+
    l('M255 241L255 320M413 241L413 320M237 249Q324 255 429 250','#9b6f5c',2)+
    l('M242 258V330M262 310H404','#f8d4b1',2.4)+
    p('M219 226L240 210H423L449 226V240H219Z',u('pk-wood'),ink,3.5)+
    l('M220 226H448',ink,2.5)+l('M231 222L435 222','#ffedce',2.3)+e(234,234,2,2,ink)+e(429,234,2,2,ink);
  return group('classroom',sign+
    shadow(332,341,134,11)+shadow(666,255,127,10)+bench(661,222,90)+
    at(650,215,helper,0,.85)+pointer+at(596,147,paw('S','hold'),-135,.9)+
    at(244,255,teacher,0,.82)+desk+
    at(326,193,displayDeck(false),65,.79)+at(308,213,paw('B','hold'),-18,.9)+
    shadow(170,391,171,16)+shadow(659,399,177,15)+
    at(159,361,bench(0,0,153),5)+at(657,365,bench(0,0,164),-6)+
    at(78,344,birds('class'),2,.94)+at(213,357,rear('K',1),1,.84)+
    at(575,361,turtle('class'),-2,.91)+at(720,345,birds('jay-class'),0,.92));
}
module.exports=lesson;

/* legacy pieces for CourtSides (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
/* ===== Toss ===== */
const SIDE={L:CourtSides.sideName('L'),R:CourtSides.sideName('R')},oppT=t=>CourtSides.other(t),oppS=x=>CourtSides.otherSide(x);
function tossRes(ts){return CourtSides.tossResult(ts)}
function tossText(m,r){return CourtSides.tossText({a:m.a.name,b:m.b.name},r)}
function tossLine(m){if(m.toss&&m.toss.serve)return`<div class="mut" style="margin-top:4px"><b>Toss:</b> ${esc(tossText(m,m.toss))}</div>`;
  return rosterDone(m)?'':`<div class="mut" style="margin-top:4px">Complete both rosters (at least 6 players and a captain each) and have both teams sign before the toss.</div>`}
function openToss(id,tb){const m=S.sm.find(x=>x.id===id);if(!m)return;if(!rosterDone(m)){alert('Complete both rosters and have both teams sign first.');return}
  const t=(tb?m.toss2:m.toss)||{};S.sx=null;S.rx=null;S.mv={id,step:'toss'};S.ts={id,tb:!!tb,w:t.w||null,c:t.c||null,o:t.o||null};render();scrollTo(0,0)}
const tsLk=()=>{const m=S.ts&&S.sm.find(x=>x.id===S.ts.id);return !!m&&(S.ts.tb?tbLocked(m):editLocked(m,'toss'))};
function tsWin(t){if(tsLk())return;S.ts.w=t;S.ts.o=null;render()}
function tsPick(c){const ts=S.ts;if(tsLk())return;if((c==='L'||c==='R')!==(ts.c==='L'||ts.c==='R'))ts.o=null;if(ts.c!==c)ts.o=null;ts.c=c;render()}
function tsOther(o){if(tsLk())return;S.ts.o=o;render()}
function tsBack(){S.ts=null;S.sx=null;S.rx=null;S.mv=null;render();scrollTo(0,0)}
function tsClear(){const ts=S.ts,m=S.sm.find(x=>x.id===ts.id);if(!m||tsLk())return;const k=ts.tb?'toss2':'toss';if(m[k]&&confirm('Remove the recorded toss?')){delete m[k];saveSM();S.ts={id:m.id,tb:ts.tb,w:null,c:null,o:null}}render()}
function tsSave(){const ts=S.ts,m=S.sm.find(x=>x.id===ts.id),r=tossRes(ts);if(!m)return;if(tsLk()){alert('The set has started, so the toss can no longer be changed.');return}if(!r){alert('Complete all the steps of the toss first.');return}
  m[ts.tb?'toss2':'toss']={w:ts.w,c:ts.c,o:ts.o,serve:r.serve,sides:r.sides};saveSM();S.ts=null;S.mv={id:m.id,step:'lineup'};render();scrollTo(0,0)}
/* the deciding set (tie break) has its own toss, m.toss2; without it the sides and the serve alternate as in the other sets */
const isTB=(m,i)=>new CourtSides(m).isDecidingSet(i);
const tbSwapAt=(m,i)=>new CourtSides(m).swapPoint(i);
const tbSwapped=(m,i)=>new CourtSides(m).swapped(i);
const tbTossOk=m=>new CourtSides(m).decidingTossDone();
const tbLocked=m=>new CourtSides(m).decidingSetStarted();
const sideOfT=(m,i,t)=>new CourtSides(m).sideAtStart(t,i);
const sideNow=(m,i,t)=>new CourtSides(m).sideOf(t,i);
const serveOfT=(m,i)=>new CourtSides(m).firstServer(i);
const tcol=t=>t==='a'?'var(--home)':'var(--away)';
function sideInfo(m){const set=bset(m),i=m.cur,L=['a','b'].find(t=>sideNow(m,i,t)==='L');return{set,i,L,Rt:L==='a'?'b':'a',srv:serveOfT(m,i)}}

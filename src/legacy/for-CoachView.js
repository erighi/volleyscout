/* legacy pieces for CoachView (views), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
const G=k=>CoachView.G(k);
const pnum=(m,pid)=>CoachView.pnum(m,pid);
function libCard(m){return CoachView.libCard(cvDep(),m)}
function togglePM(k){CoachView.togglePM(cvDep(),k)}
const panelBox=h=>CoachView.panelBox(h);
const subLog=m=>CoachView.subLog(m);
function subCard(m){return CoachView.subCard(cvDep(),m)}
function homePts(m){return CoachView.homePts(m)}
const lockBtns=h=>CoachView.lockBtns(h);
function serveGate(m){return CoachView.serveGate(cvDep(),m)}
const gateBtns=(m,h)=>CoachView.gateBtns(cvDep(),m,h);
function serveCard(m){return CoachView.serveCard(cvDep(),m)}
function compactTop(m,x,y){return CoachView.compactTop(cvDep(),m,x,y)}
function toReport(m){return CoachView.toReport(m)}
function toBoxes(m){return CoachView.toBoxes(cvDep(),m)}
function elapsed(m){return CoachView.elapsed(cvDep(),m)}
function timeLeft(m){return CoachView.timeLeft(cvDep(),m)}
function toggleTimer(){CoachView.toggleTimer(cvDep())}
setInterval(()=>{const el=document.getElementById('tmr');if(!el||!S.cur)return;const m=get(S.cur);if(!m)return;const l=timeLeft(m),up=l<=0?'1':'0';if(el.dataset.up!==up){render();return}el.textContent=fmtT(l)},1000);
const byNum=(a,b)=>CoachView.byNum(a,b);
const snap=t=>CoachView.snap(cvDep(),t);
const get=id=>CoachView.get(cvDep(),id);
const sc=(m,i)=>CoachView.sc(m,i);
const target=(m)=>CoachView.target(m);
function go(t){CoachView.go(cvDep(),t)}
function open_(id){CoachView.open_(cvDep(),id)}
function endPopup(m,wn,sw,x,y,won){return CoachView.endPopup(m,wn,sw,x,y,won)}
const cnt=L=>CoachView.cnt(L);
const over=(m,L)=>CoachView.over(cvDep(),m,L);
function setDate(v){CoachView.setDate(cvDep(),v)}
function setFmt(v){CoachView.setFmt(cvDep(),v)}
function rosterView(m){return CoachView.rosterView(cvDep(),m)}
function reAuto(m,si){CoachView.reAuto(cvDep(),m,si)}
function setSetView(i){CoachView.setSetView(cvDep(),i)}
function f5Card(m){return CoachView.f5Card(cvDep(),m)}
function pastSetView(m,si){return CoachView.pastSetView(cvDep(),m,si)}
function listPick(pid){CoachView.listPick(cvDep(),pid)}
function sideList(m,ok,all){return CoachView.sideList(cvDep(),m,ok,all)}
function setView(m){return CoachView.setView(cvDep(),m)}
function tabsHtml(m){return CoachView.tabsHtml(cvDep(),m)}
function listView(){return CoachView.listView(cvDep())}
function toggleLM(){CoachView.toggleLM(cvDep())}
function matchView(m){return CoachView.matchView(cvDep(),m)}
function teamsView(){return CoachView.teamsView(cvDep())}
function statsView(){return CoachView.statsView(cvDep())}
/* what the old code still owns, handed to CoachView */
const cvDep=()=>({curLU:(m,i)=>curLU(m,i),ruleTO:r=>ruleTO(r),ruleOf:m=>ruleOf(m),ruleMin:r=>ruleMin(r),tmOf:m=>tmOf(m),lvlHead:t=>lvlHead(t),actRow:()=>actRow(),pieBox:m=>pieBox(m),libsOf:m=>libsOf(m),alOf:m=>alOf(m),SC:()=>SC,S:S,get:id=>get(id),render:()=>render(),save:()=>save(),injured:m=>injured(m),libCheck:(m,si,o,i)=>libCheck(m,si,o,i),libSwap:(m,o,i,r)=>libSwap(m,o,i,r),sbRole:(m,o,i)=>sbRole(m,o,i),subCheck:(m,si,o,i)=>subCheck(m,si,o,i),subState:(m,si)=>subState(m,si),subsUsed:(m,si)=>subsUsed(m,si),ruleSub:r=>ruleSub(r),ruleFive:r=>ruleFive(r),autoLib:m=>autoLib(m),router:ROUTER,allRules:()=>allRules(),TMB:TMB,attendStats:()=>attendStats(),inTeam:(p,id)=>inTeam(p,id),myTeam:()=>myTeam(),myTeams:()=>myTeams(),pNum:(p,t)=>pNum(p,t),prefSlots:x=>prefSlots(x),prefsOf:p=>prefsOf(p),roleOptsHtml:(p,t)=>roleOptsHtml(p,t),serveStats:()=>serveStats(),statsFilter:()=>statsFilter(),tnFmt:x=>tnFmt(x),tnTeamIds:(t,a)=>tnTeamIds(t,a),tv:(p,t)=>tv(p,t),autoServe:(m,si)=>autoServe(m,si),f5Mid:(m,i)=>f5Mid(m,i),f5s:(m,i)=>f5s(m,i),fmtT:x=>fmtT(x),libSetup:(m,l)=>libSetup(m,l),lostTable:m=>lostTable(m),pieBox:m=>pieBox(m),serveTable:m=>serveTable(m),setBusy:(m,i)=>setBusy(m,i),setReady:(m,i)=>setReady(m,i),setStarted:(m,i)=>setStarted(m,i),setWin:(m,i,x,y)=>setWin(m,i,x,y),setsWon:m=>setsWon(m),sysCheck:(m,ok)=>sysCheck(m,ok),tally:m=>tally(m),save:()=>save(),canRoleEdit:m=>canRoleEdit(m),curSet:m=>curSet(m),luHtml:(m,t)=>luHtml(m,t),matchBusy:m=>matchBusy(m),pie:(...a)=>pie(...a),reopenBtn:m=>reopenBtn(m),resetBtn:(m,si)=>resetBtn(m,si),ruleText:r=>ruleText(r),setPos:(p,pid)=>setPos(p,pid),sysFit:(sl,i,r)=>sysFit(sl,i,r),sysSlots:(m,a)=>sysSlots(m,a),tnOpts:v=>tnOpts(v),copy:x=>copy(x),getRule:k=>getRule(k)});

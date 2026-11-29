/* legacy pieces for SetPlay (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
function rallyDone(m,prevServing){if(prevServing!==curLU(m,m.n).serving)autoLib(m)}
function setWin(m,si,x,y){return SetPlay.coachWinner(setRule(m,si),x,y,ruleMin(ruleOf(m))?()=>timeLeft(m):null)}
function point(t,type){const m=get(S.cur);if(m.done)return;const sv0=curLU(m,m.n).serving;m.log.push({t,type,s:m.n});rallyDone(m,sv0);save();render()}
const autoServe=(m,si)=>{m.sv=m.sv||{};const f=SetPlay.firstServerOf(m.sv,si,()=>ruleOf(m).sets.length);if(f)m.sv[si]=f};
function setPd(){const m=get(S.cur);if(!m)return;S.pd=m.id+':'+m.n;render()}
function endSet(){const m=get(S.cur);if(m.n<ruleOf(m).sets.length-1){m.n++;autoServe(m,m.n)}S.sb=null;S.pm=null;S.mt='set';S.setv=null;S.pick=null;S.pv='cur';save();render();scrollTo(0,0)}
function note(v){get(S.cur).notes=v;save()}
const curSet=m=>SetPlay.viewedSet(m,S.setv);
const setReady=(m,si)=>SetPlay.isReady(m,si);
function startSet(){const m=get(S.cur);{const ev=sysEval(m,(m.st[m.n]||[]).map(id=>m.lu.h.some(x=>x.pid===id)?id:null));if(!f5s(m,m.n)&&ev.state==='bad'&&!confirm('The line-up does not match the '+m.sys+' system. Start the set anyway?'))return}if(ruleMin(ruleOf(m))&&!tmOf(m)){m.tm={acc:0,run:Date.now()};save()}m.ss=m.ss||{};m.ss[m.n]=true;if(alOf(m).on&&!m.log.some(e=>e.s===m.n)&&!(m.sb||[]).some(x=>x.s===m.n)){autoLib(m)}save();S.mt='scout';S.pv='cur';S.pick=null;render();scrollTo(0,0)}
const setStarted=(m,si)=>SetPlay.isStarted(m,si);
function clearSet(){const m=get(S.cur);if(setStarted(m,curSet(m)))return;m.st[curSet(m)]=[null,null,null,null,null,null];reAuto(m,curSet(m));save();S.pick=null;render()}
const setBusy=(m,si)=>SetPlay.isBusy(m,si);
const canResetSet=(m,si)=>SetPlay.canReset(m,si);
function resetSet(si){const m=get(S.cur);if(!m||si==null)si=m.n;if(!canResetSet(m,si))return;
  const n=si+1;
  if(!confirm('Delete everything scouted in set '+n+' (points, serves, grades, substitutions and timeouts) and start the set again? The starting line-up and first serve are kept.'+(m.done?' The match will be reopened.':'')+(m.rs&&m.rs[si]?' Roles go back to what they were in that set.':'')+' This cannot be undone.'))return;
  SetPlay.discard(m,si,!!ruleMin(ruleOf(m)));
  S.pd=null;S.sb=null;S.pm=null;S.pick=null;S.setv=null;S.mt='set';S.pv='cur';save();render();scrollTo(0,0)}
function resetBtn(m,si){const n=si+1;
  if(canResetSet(m,si))return`<div class="card"><b>Missed something in set ${n}?</b><div class="mut">Delete everything scouted in set ${n} and scout it again. The starting line-up and first serve are kept.</div><div style="margin-top:10px"><button class="del" onclick="resetSet(${si})">Delete and re-scout set ${n}</button></div></div>`;
  return`<div class="mut" style="margin-top:8px">Set ${n} cannot be deleted on its own because a later set has already been scouted.</div>`}
function reopenSet(){const m=get(S.cur);if(m.n<1||m.done||setBusy(m,m.n))return;m.n--;S.setv=null;S.pick=null;S.sb=null;S.pv='cur';S.mt='scout';save();render();scrollTo(0,0)}
function reopenBtn(m){if(m.n<1||m.done||setBusy(m,m.n))return'';return`<div class="card"><b>Closed set ${m.n} by mistake?</b><div class="mut">Reopen it to carry on scoring. The set ${m.n+1} setup is kept.</div><div style="margin-top:10px"><button onclick="reopenSet()">Reopen set ${m.n}</button></div></div>`}
function bset(m){return SetPlay.current(m)}
function startSetS(){const m=S.sm.find(x=>x.id===S.mv.id),set=bset(m);if(set.on)return;if(!lineupDone(m)){alert('Both teams need a full line-up: six players, or five where a team plays with five.');return}
  if(!confirm('Start set '+(m.cur+1)+' now? The start time is recorded, and the match details, rosters, toss and line-up are locked.'))return
  set.on=true;set.t0=Date.now();scLog(m,m.cur||0,{k:'start'});S.bp=null;S.mv.step='board';saveSM();render();scrollTo(0,0)}
const scSc=(m,i)=>{const x=scState(m,i);return[x.pts.a,x.pts.b]};
function scWinner(m,i){const set=m.sets&&m.sets[i];if(!set||!set.on||set.end)return null;const{win,hard}=scSetRule(m,i);return SetPlay.winner(scState(m,i).pts,win,hard)}
const scCnt=(set,k,t)=>SetPlay.count(set,k,t);
const scEKey=(m,i)=>SetPlay.endKey(m,i);
function scEndAsk(){S.sdis=null;render();const b=document.getElementById('se-c');if(b)b.focus()}
/* End set: a set that is stopped before it is won (a team forfeits the set). The other team is credited with the points needed to win the set, the forfeiting team keeps its points, and the next set can still be played. The popup also leads to End match. */
function scFfResult(m,i,f){const{win,hard}=scSetRule(m,i);return SetPlay.forfeit(win,hard,scState(m,i).pts,f)}
function scSetEndAsk(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||m.fin)return;const i=m.cur||0,set=bset(m);if(!set.on||set.end)return;if(scWinner(m,i)){scEndAsk();return}S.sfq={id:m.id,reason:null};render();const b=document.getElementById('sf-c');if(b)b.focus()}
function scSetFfPick(f){const q=S.sfq;if(!q||(f!=='a'&&f!=='b'&&f!=='susp'))return;q.reason=f;render();const b=document.getElementById('sf-r-'+f);if(b)b.focus()}
function scSetFfCancel(){S.sfq=null;render()}
function scSetFfMatch(){S.sfq=null;scFinAsk()}
function scSetFfConfirm(){const q=S.sfq,m=q&&S.sm.find(x=>x.id===q.id);if(!m||m.fin||(q.reason!=='a'&&q.reason!=='b'&&q.reason!=='susp'))return;const i=m.cur||0,set=bset(m);if(!set.on||set.end)return;
  if(q.reason==='susp'){S.sfq=null;S.mfq={id:m.id,reason:'susp'};scFinConfirm();return}
  const r=scFfResult(m,i,q.reason);set.end={ts:Date.now(),a:r.a,b:r.b,w:r.w,ff:r.f};S.sdis=null;S.sfq=null;const mw=scMatchWinner(m);
  saveSM();scLog(m,i,{k:'end',w:r.w,sc:[r.a,r.b],mw:mw||null,ff:r.f});if(mw)S.mfq={id:m.id,reason:'win'};render();scrollTo(0,0)}
function scEndCancel(){const m=S.sm.find(x=>x.id===S.mv.id);if(m)S.sdis=scEKey(m,m.cur||0);render()}
function scEndConfirm(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m)return;const i=m.cur||0,set=bset(m),w=scWinner(m,i);if(!w)return;const x=scState(m,i).pts;
  set.end={ts:Date.now(),a:x.a,b:x.b,w};S.sdis=null;const mw=scMatchWinner(m);
  saveSM();scLog(m,i,{k:'end',w,sc:[x.a,x.b],mw:mw||null});if(mw)S.mfq={id:m.id,reason:'win'};render();scrollTo(0,0)}
function scReopen(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m)return;const i=m.cur||0,set=bset(m);if(!set.end||m.sets.length>i+1)return;delete set.end;if(m.res)delete m.res.winner;
  S.sdis=scEKey(m,i);saveSM();scLog(m,i,{k:'reopen',sc:scSc(m,i)});render()}
function scNextSet(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m)return;const i=m.cur||0,set=bset(m);if(!set.end||scMatchWinner(m)||m.sets.length>i+1)return;
  m.sets.push({lu:{a:[null,null,null,null,null,null],b:[null,null,null,null,null,null]},on:false,pts:[]});m.cur=i+1;S.bp=null;S.sdis=null;S.mv.step='lineup';saveSM();render();scrollTo(0,0)}
const scQ=set=>SetPlay.order(set);
function scSub(t,out,inn,cap){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set))return;const o=scSubOpts(m,set,t,scState(m,m.cur||0));
  if(!o.outs.includes(String(out))||!(o.ins[String(out)]||[]).includes(String(inn)))return;const cn=scCapNeed(m,t,scState(m,m.cur||0),out,inn);if(cn.need&&!(cap!=null&&cn.opts.includes(String(cap))))return;(set.subs=set.subs||[]).push(Object.assign({t,out:String(out),inn:String(inn),at:(set.pts||[]).length,q:scQ(set)},cn.need?{cap:String(cap)}:{}));saveSM();scLog(m,m.cur||0,{k:'sub',t,out:String(out),inn:String(inn),sc:scSc(m,m.cur||0),left:Math.max(0,scSubMax(m)-set.subs.filter(e=>e.t===t).length),cap:cn.need?String(cap):undefined});render()}
/* remove points from a team (rotation fault found a few points later): the team's last n points are taken out of the log wherever they are; timeouts, substitutions and five-player entries stay, moved back so that they keep their place among the remaining points */
function scRemoveAsk(t){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set)||!scState(m,m.cur||0).pts[t])return;S.rpq={id:m.id,t,n:1};render();const b=document.getElementById('rp-c');if(b)b.focus()}
function scRemoveN(d){const q=S.rpq,m=q&&S.sm.find(x=>x.id===q.id);if(!m)return;const mx=scState(m,m.cur||0).pts[q.t];q.n=Math.max(1,Math.min(mx,q.n+d));render();const b=document.getElementById(d<0?'rp-less':'rp-more');if(b)b.focus()}
function scRemoveCancel(){const t=S.rpq&&S.rpq.t;S.rpq=null;render();const b=t&&document.getElementById('rp-btn-'+t);if(b&&!b.disabled)b.focus()}
function scRemoveConfirm(){const q=S.rpq;S.rpq=null;if(!q){render();return}scRemove(q.t,q.n);const b=document.getElementById('rp-btn-'+q.t);if(b&&!b.disabled)b.focus()}
function scRemove(t,n){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set))return;const sc0=scSc(m,m.cur||0),k=SetPlay.removePoints(set,t,n);if(!k)return;
  saveSM();scLog(m,m.cur||0,{k:'remove',t,n:k,sc0,sc:scSc(m,m.cur||0)});render()}
function scTo(t){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set)||scToLeft(m,set,t)<1)return;(set.tos=set.tos||[]).push({t,at:(set.pts||[]).length,q:scQ(set)});saveSM();scLog(m,m.cur||0,{k:'timeout',t,sc:scSc(m,m.cur||0),left:scToLeft(m,set,t)});render()}
function scLeave(t,num,reason,cap){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||!m.rule||!ruleFive(m.rule)||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set))return;
  const st=scState(m,m.cur||0);if(st.five[t]||!st.pos[t].some(x=>x!=null&&String(x)===String(num)))return;
  const cn=scCapNeed(m,t,st,num,null);if(cn.need&&!(cap!=null&&cn.opts.includes(String(cap))))return;(set.f5m=set.f5m||[]).push(Object.assign({t,at:(set.pts||[]).length,lost:num,reason:reason||'Injury',q:Date.now()},cn.need?{cap:String(cap)}:{}));S.lv=null;saveSM();scLog(m,m.cur||0,{k:'five',t,lost:num,reason:reason||'Injury',sc:scSc(m,m.cur||0)});render()}
function scPt(t){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||(t!=='a'&&t!=='b'))return;const set=bset(m);if(!SetPlay.isOpen(m,set))return;(set.pts=set.pts||[]).push(t);saveSM();{const i=m.cur||0,x=scState(m,i);scLog(m,i,{k:'point',t,sc:[x.pts.a,x.pts.b],sv:x.srv,gh:x.gh||null})}render();{const b=document.getElementById('sw-c');if(b)b.focus()}}
const scCanUndo=set=>SetPlay.canUndo(set);
function scSwapOk(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m)return;const i=m.cur||0,set=bset(m);if(!tbSwapped(m,i))return;set.swk=tbSwapAt(m,i);saveSM();const x=scState(m,i);scLog(m,i,{k:'swap',t:set.pts[set.swk-1],sc:[x.pts.a,x.pts.b]});render()}
function scUndo(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||m.fin)return;const set=bset(m);if(!scCanUndo(set))return;
  const u=SetPlay.undo(set);
  saveSM();scLog(m,m.cur||0,Object.assign({k:'undo'},u,{sc:scSc(m,m.cur||0)}));render()}

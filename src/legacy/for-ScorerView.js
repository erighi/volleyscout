/* legacy pieces for ScorerView (views), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
function rosterViewS(){return ScorerView.rosterView(scDep())}
function scorerMatches(){return ScorerView.matchesView(scDep())}
function tossView(){return ScorerView.tossView(scDep())}
function showStep(m,k){ScorerView.showStep(scDep(),m,k)}
function openMatch(id){ScorerView.openMatch(scDep(),id)}
function goStep(k){ScorerView.goStep(scDep(),k)}
function matchRO(m){return ScorerView.matchRO(scDep(),m)}
function rosterRO(m){return ScorerView.rosterRO(scDep(),m)}
function tossRO(m,tb){return ScorerView.tossRO(scDep(),m,tb)}
const lockedM=(id,k)=>ScorerView.lockedM(scDep(),id,k);
const libLine=(m,t)=>{const L=m[t].pl.filter(p=>p.lib),any=['a','b'].some(k=>m[k].pl.some(p=>p.lib));return L.length?`<div class="libs" aria-label="${esc(m[t].name)} libero numbers">Libero${L.length>1?'s':''}${L.map(p=>` <b>#${esc(p.n)}</b>`).join('')}</div>`:any?`<div class="libs" aria-hidden="true" style="visibility:hidden">Libero <b>#00</b></div>`:''};
function openBoard(id){const m=S.sm.find(x=>x.id===id);if(!m)return;bset(m);S.sx=null;S.ts=null;S.rx=null;S.bp=null;S.mv={id,step:'board'};render();scrollTo(0,0)}
function lineupView(){return ScorerView.lineupView(scDep())}
function openSign(id){const m=S.sm.find(x=>x.id===id);if(!m||!m.fin)return;S.sx=null;S.ts=null;S.rx=null;S.bp=null;S.sg=null;S.mv={id,step:'sign'};render();scrollTo(0,0)}
function signView(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m||!m.fin){S.mv=null;return scorerMatches()}const f=m.fin,w=f.w;
  const sets=f.sets.map((x,i)=>`<div>Set ${i+1}: ${esc(m.a.name)} ${x[0]} : ${x[1]} ${esc(m.b.name)}${x[2]?'':' (unfinished)'}</div>`).join(''),ready=FINREQ.every(k=>m.sigE&&m.sigE[k])&&mvpDone(m),sigOk=FINREQ.every(k=>m.sigE&&m.sigE[k]),
    mvpCard=mvpNeeded(m)?`<div class="card" role="group" aria-label="MVP nominations"><b>Most valuable player</b><div class="mut">Each team nominates a player of the other team.</div>${['a','b'].map(t=>{const o=t==='a'?'b':'a',cur=m.mvp&&m.mvp[t];return`<div style="margin-top:10px"><b>${esc(m[t].name)}</b> nominates a player of ${esc(m[o].name)}</div>${f.signed?`<div>${cur!=null&&cur!=='-'?scPn(m,o,cur):'No nomination'}</div>`:`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px" role="group" aria-label="${esc(m[t].name)} nomination">${(m[o].pl||[]).filter(p=>p.n!=null&&String(p.n)!=='').map(p=>`<button id="mvp-${t}-${esc(p.n)}" aria-pressed="${cur===String(p.n)}" style="flex:1 1 40%;min-width:0;padding:8px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;${cur===String(p.n)?'background:var(--home);color:var(--onc);border-color:var(--home)':''}" onclick="scMvp('${t}','${esc(p.n)}')">${scPn(m,o,p.n)}</button>`).join('')}<button id="mvp-${t}--" aria-pressed="${cur==='-'}" style="flex:1 1 100%;${cur==='-'?'background:var(--home);color:var(--onc);border-color:var(--home)':''}" onclick="scMvp('${t}','-')">No nomination</button></div>`}`}).join('')}</div>`:'';
  return`${crumbs(m,'sign')}<h1 style="margin-top:10px">Signatures</h1><div class="mut">${esc(m.a.name)} v ${esc(m.b.name)}</div>
  <div class="card"><b>${esc(scFinTxt(m,f.reason))}</b><div style="margin-top:4px">${w?'Winner: '+esc(m[w].name):'No winner'}</div><div style="margin-top:6px">${sets}</div></div>
  ${f.signed?`<div class="card"><b>Match complete</b><div class="mut">All the required signatures were collected at ${hm(f.signed)}.</div><div class="row" style="margin-top:8px"><button class="pri" onclick="goStep('sheet')">Open the scoresheet</button><button onclick="goStep('log')">Action log</button></div></div>`:`<div class="mut" style="margin:8px 0">Both captains, the 1st referee and the scorer must sign. The 2nd referee signs if there is one.</div>`}
  ${mvpCard}
  ${['ca','cb','r1','r2','sc'].map(k=>signPad(m,k)).join('')}
  ${f.signed?'':`<div class="row" style="margin-top:12px"><button class="pri" id="fin-ok"${ready?'':' disabled'} onclick="scFinish()">Finish match</button>${Object.keys(m.sigE||{}).length?'':`<button onclick="scFinReopen()">Back to the scoreboard</button>`}</div>${ready?'':`<div class="mut" style="margin-top:4px">Finish match is available once the required signatures${mvpNeeded(m)?' and both MVP nominations':''} are saved.</div>`}`}`}
function openSetView(id,i){const m=S.sm.find(x=>x.id===id);if(!m||!m.sets||!m.sets[i])return;S.sx=null;S.ts=null;S.rx=null;S.bp=null;S.mv={id,step:'set',si:i};render();scrollTo(0,0)}
function scSetView(){const m=S.sm.find(x=>x.id===S.mv.id),i=S.mv&&S.mv.si,set=m&&m.sets&&m.sets[i];if(!m||!set){S.mv=null;return scorerMatches()}
  const st=scState(m,i),e=set.end,scAt=(at,t)=>{let x=0,y=0;(set.pts||[]).slice(0,at).forEach(q=>{if(q==='a')x++;else y++});return t==='a'?x+':'+y:y+':'+x};
  const box=t=>`<div style="flex:1;min-width:0;border:1px solid var(--line);border-radius:12px;padding:10px"><b>${esc(m[t].name)}</b><div style="margin-top:6px">Points: ${st.pts[t]}</div><div>Timeouts: ${scCnt(set,'tos',t)}${st.tos[t].length?' ('+st.tos[t].join(', ')+')':''}</div><div>Substitutions: ${scCnt(set,'subs',t)}</div>${(set.subs||[]).filter(q=>q.t===t).map(q=>`<div class="mut">#${esc(q.out)} out, #${esc(q.inn)} in at ${scAt(q.at,t)}</div>`).join('')}${f5(set,t)||st.five[t]?'<div class="mut">Played with 5 players</div>':''}<div class="mut" style="margin-top:6px">Start line-up: ${set.lu[t].map(x=>x==null?'-':esc(x)).join(' ')}</div></div>`;
  const sideL=['a','b'].find(t=>sideOfT(m,i,t)==='L'),mins=e&&set.t0?Math.max(0,Math.round((e.ts-set.t0)/60000)):null;
  return`${crumbs(m,'set'+i)}<h1 style="margin-top:10px">Set ${i+1}</h1><div class="mut">${esc(m.a.name)} v ${esc(m.b.name)}</div>
  <div class="card"><b>${e?esc(m[e.w].name)+' won the set'+(e.ff?' ('+esc(m[e.ff].name)+' forfeited)':''):'Set in progress'}</b><div style="margin-top:4px;font-size:20px;font-weight:700">${esc(m.a.name)} ${st.pts.a} : ${st.pts.b} ${esc(m.b.name)}</div><div class="mut" style="margin-top:4px">${set.t0?'Started '+hm(set.t0):'Not started'}${e?' \u00b7 Ended '+hm(e.ts)+(mins!=null?' \u00b7 '+mins+' min':''):''}</div>${i===m.cur&&!m.fin?`<div class="row" style="margin-top:8px"><button class="pri" onclick="openBoard('${m.id}')">Back to the scoreboard</button></div>`:''}</div>
  <div style="display:flex;gap:10px;margin-top:10px">${box('a')}${box('b')}</div>
  <div class="row" style="margin-top:12px"><button onclick="goStep('sheet')">Scoresheet</button><button onclick="goStep('log')">Action log</button></div>`}
const scPn=(m,t,x)=>{const q=(m[t].pl||[]).find(p=>String(p.n)===String(x));return '#'+esc(x)+(q&&q.name?' '+esc(q.name):'')};
/* what the old code still owns, handed to ScorerView: the screen state, the data lists, the redraw and the score table functions */
const scDep=()=>({ui:UI,lib:LIB,render:()=>render(),state:(m,i)=>scState(m,i),subOpts:(m,set,t,st)=>scSubOpts(m,set,t,st),toLeft:(m,set,t)=>scToLeft(m,set,t),capNeed:(m,t,st,x,n)=>scCapNeed(m,t,st,x,n),sub:(t,o,i,c)=>scSub(t,o,i,c),to:t=>scTo(t),leave:(t,x,r,c)=>scLeave(t,x,r,c),steps:STEPS,stepsDone:m=>stepsDone(m),stepHead:(m,k)=>stepHead(m,k),crumbs:(m,c)=>crumbs(m,c),editLocked:(m,k)=>editLocked(m,k),roNote:k=>roNote(k),roLine:t=>roLine(t),teamSigned:(m,t)=>teamSigned(m,t),sigSvg:(s,sh)=>sigSvg(s,sh),tossText:(m,r)=>tossText(m,r),sttOf:id=>sttOf(id),hdf:HDF,openStep:{match:id=>editSM(id),roster:id=>openRoster(id),toss:(id,tb)=>openToss(id,tb),lineup:id=>openLineup(id),board:id=>openBoard(id),sheet:id=>openSheet(id),log:id=>openLog(id)},openSign:id=>openSign(id),winner:(m,i)=>scWinner(m,i),matchWinner:m=>scMatchWinner(m),eKey:(m,i)=>scEKey(m,i),cnt:(set,k,t)=>scCnt(set,k,t),setsWon:(m,t)=>scSetsWon(m,t),finSets:m=>scFinSets(m),finWinner:(m,r)=>scFinWinner(m,r),finTxt:(m,r)=>scFinTxt(m,r),ffResult:(m,i,f)=>scFfResult(m,i,f),pn:(m,t,x)=>scPn(m,t,x),toMax:m=>scToMax(m),save:()=>saveSM(),smForm:()=>smForm(),boardView:()=>boardView(),sheetView:()=>sheetView(),logView:()=>logView(),signView:()=>signView(),setView:()=>scSetView(),stepSoon:(m,k)=>stepSoon(m,k),bySt:(L,fn)=>bySt(L,fn),tossLine:m=>tossLine(m),sideInfo:m=>sideInfo(m),lineupDone:m=>lineupDone(m),spie:(...a)=>spie(...a),libLine:(m,t)=>libLine(m,t),tcol:t=>tcol(t),sgPad:(m,t)=>sgPad(m,t),sheetHtml:m=>sheetHtml(m)});
function scSubAsk(t){ScorerView.subAsk(scDep(),t)}
function scSubPick(k,x){ScorerView.subPick(scDep(),k,x)}
function scSubCancel(){ScorerView.subCancel(scDep())}
function scSubConfirm(){ScorerView.subConfirm(scDep())}
function scToAsk(t){ScorerView.toAsk(scDep(),t)}
function scToCancel(){ScorerView.toCancel(scDep())}
function scToConfirm(){ScorerView.toConfirm(scDep())}
function scLvOpen(t){ScorerView.lvOpen(scDep(),t)}
function scLvWho(t,x){ScorerView.lvWho(scDep(),t,x)}
function scLvBack(){ScorerView.lvBack(scDep())}
function scLvReason(r){ScorerView.lvReason(scDep(),r)}
function boardView(){return ScorerView.boardView(scDep())}
/* ===== Organiser (name or logo in the first cell of the sheet) ===== */
Organiser.load();

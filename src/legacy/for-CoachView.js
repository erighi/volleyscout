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
function setView(m){
  const si0=curSet(m);if(si0===m.n&&autoServe(m,si0),m.sv&&m.sv[si0])save();
  const si=curSet(m),cur=m.st[si]=m.st[si]||[null,null,null,null,null,null],all=m.lu.h,sv=(m.sv=m.sv||{})[si];
  const ok=cur.map(id=>all.some(x=>x.pid===id)?id:null),filled=ok.filter(Boolean).length,need=f5s(m,si)?5:6;
  let h='';
  if(m.n>0)h+=`<div style="margin-bottom:8px">${Array.from({length:m.n+1},(_,i)=>`<button class="chip" style="min-height:36px;${i===si?'background:var(--home);color:var(--onc);border-color:var(--home)':''}" aria-pressed="${i===si}" onclick="setSetView(${i})">Set ${i+1}</button>`).join('')}</div>`;
  if(si<m.n)return h+pastSetView(m,si);
  const locked=si===m.n&&setStarted(m,si);
  if(si===m.n)h+=reopenBtn(m)+(locked?`<div class="card"><b>Set ${si+1} is locked.</b><div class="mut">The first action has been recorded, so the set-up on this tab can no longer be changed. Use the Scout tab for substitutions and the libero.</div><div class="row" style="margin-top:10px"><button class="pri" onclick="S.mt='scout';render()">Back to scouting</button><button class="del" onclick="resetSet(${si})">Delete and re-scout set ${si+1}</button></div></div>`:'')+libSetup(m,locked);
  h+=`<h2 style="margin-top:8px">First serve, set ${si+1}</h2><div class="mut" style="margin-bottom:6px">${esc(m.home)} will:</div><div class="seg" role="group" aria-label="First serve">${[['h','Serve'],['a','Receive']].map(([k,n])=>`<button style="min-height:54px;overflow-wrap:anywhere" aria-pressed="${sv===k}" onclick="setServe('${k}')"${locked?' disabled':''}>${esc(n)}</button>`).join('')}</div>${sv?`<div style="margin-top:6px">${esc(sv==='h'?m.home:m.away)} serves, ${esc(sv==='h'?m.away:m.home)} receives.</div>${si>0?(si===ruleOf(m).sets.length-1?'<div class="mut">Deciding set: a new toss decides who serves first.</div>':'<div class="mut">Set automatically: the first serve alternates each set. Change it if needed.</div>'):''}`:`<div style="color:var(--bad);margin-top:6px">${si>0&&si===ruleOf(m).sets.length-1?'Deciding set: a new toss decides who serves first. ':'Not set yet. '}Choose serve or receive for your team.</div>`}
  <h2>Team system</h2><div class="seg" role="group" aria-label="Team system" style="margin-bottom:6px">${['6-2','5-1','4-2','none'].map(k=>`<button aria-pressed="${(m.sys||'none')===k}" onclick="setSys('${k}')"${locked?' disabled':''}>${k==='none'?'None':k}</button>`).join('')}</div><div class="mut">Applies to the whole match.</div>
  ${ruleOf(m).five||f5s(m,si)?`<h2>Players on court</h2><div class="seg" role="group" aria-label="Players on court" style="margin-bottom:6px">${[[false,'6 players'],[true,'5 players']].map(([v,l])=>`<button aria-pressed="${f5s(m,si)===v}" onclick="setFive(${v})"${locked?' disabled':''}>${l}</button>`).join('')}</div><div class="mut">Five players: position 6 is greyed out, with three players in front and two in the back. Every sixth rotation is a ghost rotation.</div>`:''}
  <h2>Starting line-up, set ${si+1}</h2>`;
  if(!all.length)return h+`<div class="card"><b>No players in this match yet.</b><div class="mut">Choose who is attending on the Roster tab first.</div><div style="margin-top:12px"><button class="pri" onclick="S.mt='roster';render()">Go to Roster</button></div></div>`;
  h+=`<div class="mut">${locked?'Starting line-up, locked.':'Tap a slice, then pick the player from the list on the right.'} Numbers run clockwise in rotation order: 1 serves, 2 to 4 are front row (4 is front left), 5 to 6 are back row.</div>
  <div style="display:flex;gap:10px;align-items:flex-start;margin-top:10px"><div style="flex:1 1 0;min-width:0"><div class="mut" style="text-align:center">Net</div>${pie(m,ok,{pid:ok[0],st:sv==='h'?'serving':sv==='a'?'receiving':''},locked,undefined,undefined,undefined,f5s(m,si)?{off6:true}:undefined)}<div class="mut" style="text-align:center">Back of the court</div></div>${!locked&&(S.pick||filled<need)?sideList(m,ok,all):''}</div>
  ${locked?'':`  <div class="row" style="margin-top:10px"><button style="flex:1" onclick="rotLU(1)" ${filled&&!setBusy(m,si)?'':'disabled'} aria-label="Rotate the line-up one position clockwise">↻ Rotate clockwise</button><button style="flex:1" onclick="rotLU(-1)" ${filled&&!setBusy(m,si)?'':'disabled'} aria-label="Rotate the line-up one position anticlockwise">↺ Rotate anticlockwise</button></div>
  <div class="row" style="margin-top:8px;flex-wrap:wrap">${si>0&&(m.st[si-1]||[]).some(Boolean)?`<button onclick="copyPrev()">Copy line-up from set ${si}</button>`:''}${filled?'<button class="del" onclick="clearSet()">Clear line-up</button>':''}</div>`}
  <div class="mut" style="text-align:center;font-size:13px">S setter, O opposite, M middle, H outside hitter, L libero, D defensive specialist</div>
  <div class="mut" style="text-align:center;margin:6px 0" aria-live="polite">${filled} of ${need} positions filled${filled===need?', line-up complete':''}</div>
  <div class="mut" style="text-align:center">${sv==='h'?esc(m.home)+' serves first: the player in P1 serves.':sv==='a'?esc(m.away)+' serves first.':'Choose who serves first.'}</div>${f5s(m,si)?'':sysCheck(m,ok)}`;
  h+=`<div class="card">${[1,2,3,4,5,6].map(p=>{const e=all.find(x=>x.pid===ok[p-1]);return`<div class="row" style="padding:3px 0"><span class="mut" style="width:28px">P${p}</span>${e?`<b>${e.num?'#'+esc(e.num):'–'}</b> ${esc(e.name)}${e.role?`<span class="mut">, ${esc(e.role)}</span>`:''}`:'<span class="mut">Empty</span>'}${p===1&&sv==='h'?'<span class="chip" style="margin-left:6px">Serving</span>':p===1&&sv==='a'?'<span class="chip" style="margin-left:6px">Receiving</span>':''}</div>`}).join('')}</div>`;
  if(si===m.n&&!locked){const need=[filled<6?`${6-filled} position${filled===5?'':'s'} still empty`:'',sv?'':'serve or receive not chosen'].filter(Boolean).join(', ');
    h+=`<div style="margin-top:16px">${!need?(m.ss&&m.ss[si]?`<div class="mut" style="margin-bottom:6px">Set ${si+1} is started. You can still change the line-up until the first action is recorded.</div><button class="pri" style="width:100%;min-height:56px;font-size:18px" onclick="S.mt='scout';render()">Back to scouting</button>`:`<button class="pri" style="width:100%;min-height:56px;font-size:18px" onclick="startSet()">Start set ${si+1}</button>`):`<button disabled style="width:100%;min-height:56px;font-size:18px">Start set ${si+1}</button><div class="mut" style="margin-top:6px">To start: ${need}.</div>`}</div>`}
  return h}
function tabsHtml(m){return CoachView.tabsHtml(cvDep(),m)}
function listView(){
  const my=myTeam(),mts0=myTeams(),mf=mts0.some(t=>t.id===S.mteam)?S.mteam:'';
  let h=`<div class="row sp"><h1>Matches</h1>${my?`<button class="pri" onclick="S.form=!S.form;render()">${S.form?'Cancel':'New match'}</button>`:''}</div>`;
  if(my&&!S.form)h+=`<div style="margin:0 0 10px"><button onclick="S.tnform=!S.tnform;render()">${S.tnform?'Cancel':'+ New tournament'}</button></div>`;
  if(S.tnform&&my&&!S.form)h+=`<div class="card"><label for="tn-n">Tournament name</label><input id="tn-n" autocomplete="off"><label for="tn-f">Default rules for its matches</label><select id="tn-f">${allRules().map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select>${mts0.length>1?`<div role="group" aria-label="Teams taking part" style="margin-top:14px"><div style="font-weight:600">Teams taking part</div>${mts0.map(t=>`<label style="display:flex;gap:8px;align-items:center;color:var(--fg);font-size:16px;margin:6px 0"><input type="checkbox" class="tn-tm" value="${t.id}" style="width:22px;height:22px;flex:none"${t.id===mf?' checked':''}><span>${esc(t.name)}</span></label>`).join('')}<div class="mut" style="font-size:13px">If two of your teams take part, the tournament shows one box for each.</div></div>`:''}<div style="margin-top:14px"><button class="pri" onclick="addTn()">Save tournament</button></div></div>`;
  if(my&&!S.form&&mts0.length>1)h+=`<div style="margin:0 0 10px"><label for="mf-t">Show matches for</label><select id="mf-t" onchange="S.mteam=this.value;render()"><option value="">All my teams</option>${mts0.map(t=>`<option value="${t.id}"${t.id===mf?' selected':''}>${esc(t.name)}</option>`).join('')}</select></div>`;
  if(!my)h+=`<div class="card"><b>Set up your team first.</b><div class="mut">Matches use your team and its players. Add it on the Teams tab.</div><div style="margin-top:12px"><button class="pri" onclick="go('teams')">Go to Teams</button></div></div>`;
  if(S.form&&my){
    const mts=myTeams(),my2=mts.find(t=>t.id===S.nt)||my,ps=S.p.filter(p=>inTeam(p,my2.id)&&!p.arch).map(p=>tv(p,my2.id)).sort(byNum);
    h+=`<div class="card"><datalist id="tl">${TMB.opponents().map(t=>`<option value="${esc(t.name)}">`).join('')}</datalist>
    ${mts.length>1?`<label for="f-t">My team</label><select id="f-t" onchange="S.nt=this.value;S.nf={a:document.getElementById('f-a').value,f:document.getElementById('f-f').value,d:document.getElementById('f-d').value,tn:document.getElementById('f-tn').value};render()">${mts.map(t=>`<option value="${t.id}"${t.id===my2.id?' selected':''}>${esc(t.name)}</option>`).join('')}</select>`:''}
    <label for="f-a">Opponent</label><input id="f-a" list="tl" autocomplete="off" value="${esc((S.nf||{}).a||'')}">
    <label for="f-tn">Tournament</label><select id="f-tn" onchange="tnPick(this.value)">${tnOpts((S.nf||{}).tn||S.ntn||'')}<option value="__new"${(S.nf||{}).tn==='__new'?' selected':''}>New tournament…</option></select><input id="f-tnn" placeholder="Tournament name" autocomplete="off" style="display:${(S.nf||{}).tn==='__new'?'block':'none'};margin-top:6px">
    <label for="f-f">Tournament rules</label><select id="f-f" onchange="nrStatus()">${allRules().map(r=>`<option value="${r.id}"${((S.nf||{}).f||tnFmt((S.nf||{}).tn||S.ntn||''))===r.id?' selected':''}>${esc(r.name)}</option>`).join('')}</select><div class="mut" id="f-rt" style="margin-top:6px"></div>
    <label for="f-d">Date</label><input id="f-d" type="date" value="${(S.nf||{}).d||new Date().toISOString().slice(0,10)}">
    <div class="row sp" style="margin-top:16px"><b>Who is playing (${esc(my2.name)})</b><span id="nr-st" class="mut"></span></div>
    ${ps.length?ps.map(p=>`<label style="display:flex;gap:8px;align-items:center;color:var(--fg);font-size:16px;margin:6px 0"><input type="checkbox" class="nr" value="${p.id}" style="width:22px;height:22px;flex:none" checked onchange="nrStatus()"><span>${p.num?'#'+esc(p.num)+' ':''}${esc(p.name)}${p.role?', '+esc(p.role):''}</span></label>`).join(''):`<div class="mut">Your team has no players yet. Add them on the Teams tab.</div>`}
    <div style="margin-top:14px"><button class="pri" onclick="addMatch()">Create match</button></div></div>`}
  if(!S.m.length&&!S.tn.length&&!S.form&&my)h+=`<div class="card"><b>No matches yet.</b><div class="mut">Tap “New match” to create your first one.</div></div>`;
  const mrow=m=>{const[a,b]=setsWon(m);return`<button class="m" onclick="open_('${m.id}')"><div class="row sp"><b>${esc(m.home)} vs ${esc(m.away)}</b><span class="num" style="font-size:24px">${a}–${b}</span></div><div class="mut">${esc(m.date)}${m.event?', '+esc(m.event):''}, ${m.done?'final':'in progress'}</div></button>`},byDate=ms=>[...ms].sort((a,b)=>b.date.localeCompare(a.date)),mTeam=m=>(S.t.find(x=>x.id===m.hid)||{name:m.home}).name,vis=mf?S.m.filter(m=>m.hid===mf):S.m;
  if(mf&&S.m.length&&!vis.length)h+=`<div class="mut" style="margin:6px 0">No matches for this team yet.</div>`;
  if(!S.tn.length)h+=byDate(vis).map(mrow).join('');
  else{
    const rec=ms=>{const dn=ms.filter(m=>m.done),w=dn.filter(m=>{const[x,y]=setsWon(m);return x>y}).length;return dn.length?w+' won, '+(dn.length-w)+' lost':''};
    const tmName=id=>(S.t.find(x=>x.id===id)||{}).name||'';
    const tmChecks=t=>{const all=S.m.filter(m=>m.tid===t.id),ids=tnTeamIds(t,all);return`<div role="group" aria-label="Teams taking part" style="margin-top:10px"><div style="font-weight:600">Teams taking part</div>${mts0.map(x=>{const has=all.some(m=>m.hid===x.id);return`<label style="display:flex;gap:8px;align-items:center;color:var(--fg);font-size:16px;margin:6px 0"><input type="checkbox" style="width:22px;height:22px;flex:none"${ids.includes(x.id)?' checked':''}${has?' disabled':''} onchange="setTnTeam('${t.id}','${x.id}',this.checked)"><span>${esc(x.name)}${has?' <span class="mut">(has matches)</span>':''}</span></label>`}).join('')}<div class="mut" style="font-size:13px">Each team taking part gets its own box.</div></div>`};
    const grp=(t,team,ms)=>{const key=(t?t.id:'_none')+':'+(team||'_'),open=(S.tnopen||{})[key]!==false,r=rec(ms),names=team?[tmName(team)]:[...new Set(ms.map(mTeam))];
      const settings=t?`<details style="margin:8px 0"${(S.tnopen||{})[key+':s']?' open':''} ontoggle="(S.tnopen=S.tnopen||{})['${key}:s']=this.open"><summary class="mut" style="cursor:pointer">Tournament settings</summary><div class="row" style="margin:8px 0;flex-wrap:wrap"><button onclick="renameTn('${t.id}')">Rename</button><button class="del" onclick="delTn('${t.id}')">Delete</button></div><label for="tf-${key}" style="margin:4px 0">Default rules</label><select id="tf-${key}" onchange="setTnFmt('${t.id}',this.value)"><option value="">Not set</option>${allRules().map(r=>`<option value="${r.id}"${t.fmt===r.id?' selected':''}>${esc(r.name)}</option>`).join('')}</select><div class="mut" style="margin:4px 0 8px;font-size:13px">New matches start with these rules. Changing them also switches matches not started yet that use the old default. Each match can still be changed on its Roster tab.</div>${mts0.length>1?tmChecks(t):''}</details>`:'';
      return`<details class="card"${open?' open':''} ontoggle="(S.tnopen=S.tnopen||{})['${key}']=this.open"><summary style="cursor:pointer"><b>${t?esc(t.name):'No tournament'}</b>${names.length?` <span style="color:var(--home);font-weight:600">· ${esc(names.join(', '))}</span>`:''} <span class="mut">· ${ms.length} match${ms.length===1?'':'es'}${r?' · '+r:''}</span></summary>${t?`<div class="row" style="margin:8px 0"><button onclick="tnAddMatch('${t.id}'${team?`,'${team}'`:''})">Add match${team&&mts0.length>1?' for '+esc(tmName(team)):''}</button></div>`:''}${settings}${ms.length?byDate(ms).map(mrow).join(''):'<div class="mut" style="margin:6px 0">No matches yet.</div>'}</details>`};
    const last=ms=>ms.reduce((x,m)=>m.date>x?m.date:x,'');
    const gs=S.tn.map(t=>{const all=S.m.filter(m=>m.tid===t.id),ids=tnTeamIds(t,all);
      let bx=ids.map(id=>({t,team:id,ms:vis.filter(m=>m.tid===t.id&&m.hid===id)}));const orph=vis.filter(m=>m.tid===t.id&&!ids.includes(m.hid));if(orph.length)bx.push({t,team:'',ms:orph});
      if(!bx.length)bx=[{t,team:'',ms:[]}];
      if(mf)bx=bx.filter(b=>b.team===mf||(!b.team&&(b.ms.length||!all.length)));
      return{t,bx}}).filter(g=>g.bx.length).sort((a,b)=>last(b.bx.flatMap(x=>x.ms)).localeCompare(last(a.bx.flatMap(x=>x.ms)))||a.t.name.localeCompare(b.t.name)),none=vis.filter(m=>!m.tid||!S.tn.some(t=>t.id===m.tid));
    h+=gs.map(g=>g.bx.map(x=>grp(x.t,x.team,x.ms)).join('')).join('')+(none.length?grp(null,'',none):'')}
  return h}
function toggleLM(){CoachView.toggleLM(cvDep())}
function matchView(m){
  m.lu=m.lu||{h:[],a:[]};m.st=m.st||{};
  const[x,y]=sc(m,m.n),[sh,sa]=setsWon(m),tl=tally(m);
  const R=ruleOf(m),sw=setWin(m,m.n,x,y),last=m.n>=R.sets.length-1,need=Math.floor(R.sets.length/2)+1;
  const tm=tmOf(m),tmin=ruleMin(R),tup=!!(tmin&&tm&&timeLeft(m)<=0);
  if(!(sw&&!m.done)&&S.pd===m.id+':'+m.n)S.pd=null;
  let h=`<div class="row sp"><button onclick="go('matches')">Back</button><button onclick="openTB()">Tactical board</button>${S.mt==='roster'?`<button class="del" onclick="del('${m.id}')">Delete</button>`:''}</div>
  <h1 style="margin-top:10px">${esc(m.home)} vs ${esc(m.away)}</h1>
  <div class="mut">${esc(m.date)}${m.event?', '+esc(m.event):''}, ${esc(R.name)}${m.sys&&m.sys!=='none'?', '+m.sys+' system':''}, set ${m.n+1}${m.done?', final':''} (sets ${sh}–${sa})</div>
  ${tabsHtml(m)}`;
  if(S.mt==='roster')return h+rosterView(m);
  if(S.mt==='set')return h+setView(m);
  if(!setReady(m,m.n)&&!m.log.some(e=>e.s===m.n))return h+`<div class="card"><b>Set ${m.n+1} is not set up yet.</b><div class="mut">Choose the line-up and serve or receive first, then start the set.</div><div style="margin-top:12px"><button class="pri" onclick="S.mt='set';render()">Go to Set ${m.n+1}</button></div></div>${reopenBtn(m)}`;
  if(Settings.layout()!=='compact')h+=`<div class="board" aria-live="polite"><div class="side h"><div class="nm">${esc(m.home)}</div><div class="num">${x}</div></div><div class="side a"><div class="nm">${esc(m.away)}</div><div class="num">${y}</div></div></div>`;
  if(tmin&&tm&&!m.done){const l=timeLeft(m);h+=`<div class="row sp" style="margin:8px 0"><span>Match time left <b id="tmr" class="num" style="font-size:28px" data-up="${l<=0?1:0}">${fmtT(l)}</b></span>${l>0?`<button onclick="toggleTimer()">${tm.run?'Pause':'Resume'}</button>`:''}</div>`}
  if(sw&&!m.done){const wn=sw[0]==='h'?m.home:m.away,pr=[...Array(m.n).keys()].filter(i=>{const[a,b]=sc(m,i);return sw[0]==='h'?a>b:b>a}).length+1;
    h+=`<div class="banner"><b>${esc(wn)}</b> has won set ${m.n+1}${sw[1]==='time'?' on time, with the most points. Time is up, so the match is over: finish the match to lock the result.':'. '+(pr>=need?'That wins the match. Finish the match to lock the result.':!last?'End the set to start the next one.':'Finish the match to lock the result.')}</div>`;
    if(S.pd!==m.id+':'+m.n)h+=endPopup(m,wn,sw,x,y,sw[1]==='time'||pr>=need||last)}
  else if(!m.done&&tup)h+=`<div class="banner">Time is up and the score is level. The next point wins the set.</div>`;
  h+=(Settings.layout()==='compact'?compactTop(m,x,y):toBoxes(m)+pieBox(m))+serveCard(m)+f5Card(m);
  if(!m.done){
    h+=gateBtns(m,`<div class="pts a"><div class="mut" style="grid-column:1/-1">Point for ${esc(m.away)}</div>${(Settings.level()==='adv'?TA.filter(x=>x[0]!=='kill'&&x[0]!=='ace'):TA).map(([k,l])=>`<button onclick="point('a','${k}')">${l}</button>`).join('')}</div>`)+`
    <div class="row" style="margin-top:12px"><button onclick="undo()" ${m.log.length||(m.sl||[]).some(e=>e.s===m.n)||(m.sb||[]).some(e=>e.s===m.n)||(m.ag||[]).some(e=>e.s===m.n)||f5Mid(m,m.n)?'':'disabled'}>Undo last point</button>${!last&&!tup?`<button onclick="endSet()">End set ${m.n+1}</button>`:''}<button class="pri" onclick="finish()">Finish match</button></div>${setBusy(m,m.n)?`<div class="row" style="margin-top:8px"><button class="del" onclick="resetSet(${m.n})">Delete and re-scout set ${m.n+1}</button></div>`:''}`}
  else h+=`<div class="row"><button onclick="finish()">Reopen match</button></div>`;
  h+=`<h2>Set scores</h2><div>${Array.from({length:m.n+1},(_,i)=>{const[a,b]=sc(m,i);return i<m.n?`<button class="chip" style="min-height:36px" onclick="S.mt='set';S.setv=${i};S.pick=null;render()">Set ${i+1}: ${a}–${b}</button>`:`<span class="chip">Set ${i+1}: ${a}–${b}</span>`}).join('')}</div>${m.n>0?'<div class="mut">Tap a finished set to see how it ended.</div>':''}
  <h2>How points were scored</h2><div class="card sc"><table><tr><th></th><th>${esc(m.home)}</th><th>${esc(m.away)}</th></tr>${T.map(([k,l])=>`<tr><td>${l}</td><td>${tl.h[k]||0}</td><td>${tl.a[k]||0}</td></tr>`).join('')}</table></div>
  ${lostTable(m)}${serveTable(m)}${toReport(m)}<h2>Scouting notes</h2><textarea rows="5" aria-label="Scouting notes" placeholder="Rotations, serving targets, weak passers, setter habits" onchange="note(this.value)">${esc(m.notes)}</textarea>`;
  return h}
function teamsView(){
  if(S.team){
    const t=S.t.find(x=>x.id===S.team),ed=S.edit&&S.edit!=='new'?S.p.find(p=>p.id===S.edit):null;
    const srt=Roster.compare,L=S.p.filter(p=>inTeam(p,t.id)&&!p.arch).map(p=>tv(p,t.id)).sort(srt),AR=S.p.filter(p=>inTeam(p,t.id)&&p.arch).map(p=>tv(p,t.id)).sort(srt),others=myTeams().filter(x=>x.id!==t.id),cand=t.mine?S.p.filter(p=>!p.arch&&!inTeam(p,t.id)&&others.some(o=>inTeam(p,o.id))).map(p=>tv(p,p.teamId)).sort(srt):[];
    let h=`<div class="row sp"><button onclick="S.team=null;S.edit=null;render()">Back</button><div class="row"><button onclick="toggleMine()">${t.mine?'Not my team':'Set as my team'}</button><button onclick="renameTeam()">Rename</button><button class="del" onclick="delTeam()">Delete</button></div></div>
    <div class="row sp" style="margin-top:10px"><h1>${esc(t.name)}</h1>${S.edit?'':'<button class="pri" onclick="editPlayer(\'new\')">Add player</button>'}</div>
    <div class="mut">${t.mine?'Your team. ':''}These are this team’s default numbers and roles. Each new match gets a copy you can change without touching this roster.</div>`;
    if(S.edit)h+=`<div class="card"><b>Player</b><div class="mut" style="font-size:13px">Name and preferred roles are the same in every team.</div><label for="p-n">Name</label><input id="p-n" autocomplete="off" value="${esc(ed?ed.name:'')}"><label for="pf-s0">Preferred roles</label><div class="mut" style="font-size:13px">First choice on top. Add more if the player has them.</div>${prefSlots(ed?prefsOf(ed):[])}<div style="margin-top:16px;border-top:1px solid var(--line);padding-top:10px"><b>In ${esc(t.name)}</b><div class="mut" style="font-size:13px">Shirt number and role belong to this team only.</div></div><label for="p-#">Shirt number</label><input id="p-#" inputmode="numeric" maxlength="3" autocomplete="off" value="${esc(ed?pNum(ed,t.id):'')}"><label for="p-r">Role in this team</label><select id="p-r">${roleOptsHtml(ed,t.id)}</select>${others.length?`<div style="margin-top:14px"><b>Also plays for</b><div class="mut">Shared players keep one set of stats across all their teams. Each team has its own number and role.</div>${others.map(o=>`<label style="display:flex;gap:8px;align-items:center;color:var(--fg);font-size:16px;margin:6px 0"><input type="checkbox" class="pt-also" value="${o.id}" style="width:22px;height:22px;flex:none"${ed&&inTeam(ed,o.id)?' checked':''}><span>${esc(o.name)}</span></label>`).join('')}</div>`:''}
    <div class="row" style="margin-top:14px"><button class="pri" onclick="savePlayer()">Save player</button><button onclick="S.edit=null;render()">Cancel</button>${ed?`<button onclick="archivePlayer('${ed.id}',${ed.arch?'false':'true'})">${ed.arch?'Restore':'Archive'}</button><button class="del" onclick="delPlayer('${ed.id}')">${[ed.teamId,...(ed.also||[])].length>1?'Remove from this team':'Remove'}</button>`:''}</div>${ed&&!ed.arch?'<div class="mut" style="margin-top:8px">Archive hides a player who has left, keeps their stats and frees the shirt number.</div>':''}</div>`;
    if(!L.length&&!AR.length&&!S.edit)h+=`<div class="card"><b>No players yet.</b><div class="mut">Add each player with a shirt number and preferred role.</div></div>`;
    L.forEach(p=>{const sh=[p.teamId,...(p.also||[])].filter(i=>i!==t.id).map(i=>(S.t.find(x=>x.id===i)||{}).name).filter(Boolean);h+=`<button class="m" onclick="editPlayer('${p.id}')"><div class="row"><span class="num" style="font-size:34px;min-width:52px">${p.num?'#'+esc(p.num):'–'}</span><div><b>${esc(p.name)}</b><div class="mut">${p.role?esc(p.role):'None'}${sh.length?' · also '+esc(sh.join(', ')):''}</div></div></div></button>`});
    if(cand.length&&!S.edit)h+=`<details class="card"${S.copen?' open':''} ontoggle="S.copen=this.open"><summary><b>Add a player from another of your teams (${cand.length})</b></summary><div class="mut" style="margin:6px 0">The player is shared, so their stats stay together.</div>${cand.map(p=>`<button class="m" onclick="shareIn('${p.id}')"><div class="row"><span class="num" style="font-size:28px;min-width:52px">${p.num?'#'+esc(p.num):'–'}</span><div><b>${esc(p.name)}</b><div class="mut">${esc([p.teamId,...(p.also||[])].map(i=>(S.t.find(x=>x.id===i)||{}).name).filter(Boolean).join(', '))}</div></div></div></button>`).join('')}</details>`;
    if(AR.length)h+=`<details class="card"${S.aopen?' open':''} ontoggle="S.aopen=this.open"><summary><b>Archived players (${AR.length})</b></summary><div class="mut" style="margin:6px 0">Hidden from new matches and line-ups. Their stats are kept. Tap a player to restore or remove.</div>${AR.map(p=>`<button class="m" onclick="editPlayer('${p.id}')"><div class="row"><span class="num" style="font-size:28px;min-width:52px">${p.num?'#'+esc(p.num):'–'}</span><div><b>${esc(p.name)}</b><div class="mut">${p.role?esc(p.role):'None'}</div></div></div></button>`).join('')}</details>`;
    return h}
  const opp=S.tab==='opps',my=TMB.mine();
  let h=`<div class="row sp"><h1>Teams</h1>${true?`<button class="pri" onclick="S.tform=!S.tform;render()">${S.tform?'Cancel':opp?'Add opponent':my?'Add another team':'Add my team'}</button>`:''}</div><div class="seg" role="group" aria-label="My team or opponents" style="margin:10px 0">${[['teams','My team'],['opps','Opponents']].map(([k,l])=>`<button aria-pressed="${S.tab===k}" onclick="go('${k}')">${l}</button>`).join('')}</div>`;
  if(S.tform)h+=`<div class="card"><label for="tm-n">${opp?'Opponent name':'Team name'}</label><input id="tm-n" autocomplete="off"><div style="margin-top:14px"><button class="pri" onclick="addTeam()">Save team</button></div></div>`;
  if(!opp&&!S.t.length&&!S.tform)h+=`<div class="card"><b>Start with your own team.</b><div class="mut">Save it once with its players, then pick it for every match. Opponents are saved automatically when you create a match, and you can manage them under Opponents on this page.</div></div>`;
  if(!opp&&S.t.length&&!my&&!S.tform)h+=`<div class="card"><b>No team is marked as yours.</b><div class="mut">Add your team here, or open a team under Opponents and choose “Set as my team”.</div></div>`;
  if(opp&&!S.t.some(t=>!t.mine)&&!S.tform)h+=`<div class="card"><b>No opponents yet.</b><div class="mut">Opponents are saved when you create a match. You can also add one here and give it a roster.</div></div>`;
  S.t.filter(t=>opp?!t.mine:t.mine).sort((a,b)=>a.name.localeCompare(b.name)).forEach(t=>{const n=S.p.filter(p=>inTeam(p,t.id)&&!p.arch).length,na=S.p.filter(p=>inTeam(p,t.id)&&p.arch).length;
    h+=`<button class="m" onclick="openTeam('${t.id}')"><div class="row sp"><b>${esc(t.name)}</b><span class="mut">${n} player${n===1?'':'s'}${na?', '+na+' archived':''}</span></div></button>`});
  return h}
function statsView(){
  const R={};
  S.m.forEach(m=>{
    if(!m.log.length)return;
    [['h',m.home],['a',m.away]].forEach(([s,name])=>{
      const k=name.toLowerCase();const r=R[k]=R[k]||{name,m:0,mw:0,sw:0,sl:0,kill:0,ace:0,block:0,err:0,given:0,pf:0,pa:0};
      const o=s==='h'?'a':'h';r.m++;if(m.done){const[x,y]=setsWon(m);if((s==='h'?x:y)>(s==='h'?y:x))r.mw++}
      m.log.forEach(e=>{if(e.t===s){r[e.type]++;r.pf++}else{r.pa++;if(e.type==='err')r.given++}});
      for(let i=0;i<=m.n;i++){if(i<m.n||m.done){const q=sc(m,i),a=s==='h'?q[0]:q[1],b=s==='h'?q[1]:q[0];if(a>b)r.sw++;else if(b>a)r.sl++}}})});
  const L=Object.values(R).sort((a,b)=>b.m-a.m||a.name.localeCompare(b.name));
  let h=`<h1>Stats</h1>${statsFilter()}${attendStats()}${serveStats()}<h2>Teams</h2><div class="mut">Totals across every match with at least one point scored. Matches won and sets are counted for finished matches and closed sets. “Errors given” counts points this team handed to opponents.</div>`;
  if(!L.length)return h+`<div class="card"><b>Nothing to show yet.</b><div class="mut">Log a match and each team’s profile appears here.</div></div>`;
  L.forEach(r=>{h+=`<div class="card sc"><b style="font-size:18px">${esc(r.name)}</b>
  <table style="margin-top:8px"><tr><th>Matches played</th><th>Matches won</th><th>Sets won</th><th>Sets lost</th></tr><tr><td>${r.m}</td><td>${r.mw}</td><td>${r.sw}</td><td>${r.sl}</td></tr></table>
  <table style="margin-top:12px"><tr><th>Points scored</th><th>Kills</th><th>Aces</th><th>Blocks</th><th>Opp. err.</th></tr><tr><td>${r.pf} (allowed ${r.pa})</td><td>${r.kill}</td><td>${r.ace}</td><td>${r.block}</td><td>${r.err}</td></tr></table>
  <div class="mut" style="margin-top:8px">Errors given: ${r.given}. Share of points from attack: ${r.pf?Math.round(r.kill/r.pf*100):0}%, from serve: ${r.pf?Math.round(r.ace/r.pf*100):0}%.</div></div>`});
  return h}
/* what the old code still owns, handed to CoachView */
const cvDep=()=>({curLU:(m,i)=>curLU(m,i),ruleTO:r=>ruleTO(r),ruleOf:m=>ruleOf(m),ruleMin:r=>ruleMin(r),tmOf:m=>tmOf(m),lvlHead:t=>lvlHead(t),actRow:()=>actRow(),pieBox:m=>pieBox(m),libsOf:m=>libsOf(m),alOf:m=>alOf(m),SC:()=>SC,S:S,get:id=>get(id),render:()=>render(),save:()=>save(),injured:m=>injured(m),libCheck:(m,si,o,i)=>libCheck(m,si,o,i),libSwap:(m,o,i,r)=>libSwap(m,o,i,r),sbRole:(m,o,i)=>sbRole(m,o,i),subCheck:(m,si,o,i)=>subCheck(m,si,o,i),subState:(m,si)=>subState(m,si),subsUsed:(m,si)=>subsUsed(m,si),ruleSub:r=>ruleSub(r),ruleFive:r=>ruleFive(r),autoLib:m=>autoLib(m),router:ROUTER,allRules:()=>allRules(),canRoleEdit:m=>canRoleEdit(m),curSet:m=>curSet(m),luHtml:(m,t)=>luHtml(m,t),matchBusy:m=>matchBusy(m),pie:(...a)=>pie(...a),reopenBtn:m=>reopenBtn(m),resetBtn:(m,si)=>resetBtn(m,si),ruleText:r=>ruleText(r),setPos:(p,pid)=>setPos(p,pid),sysFit:(sl,i,r)=>sysFit(sl,i,r),sysSlots:(m,a)=>sysSlots(m,a),tnOpts:v=>tnOpts(v),copy:x=>copy(x),getRule:k=>getRule(k)});

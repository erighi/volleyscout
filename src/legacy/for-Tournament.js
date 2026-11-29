/* legacy pieces for Tournament (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
const TNK=Store.key('tournaments');
S.tn=Store.read(TNK,[]);
function saveTn(){Store.write(TNK,S.tn)}
const newTn=(name,fmt,teams)=>{const n=S.tn.length,t=TNB.create(name,fmt,teams);if(S.tn.length>n)saveTn();return t};
const tnTeams=t=>TNB.wrap(t).teams(S.t.map(x=>x.id));
const tnTeamIds=(t,ms)=>TNB.wrap(t).teamsWithMatches(S.t.map(x=>x.id),ms.map(m=>m.hid));
function setTnTeam(id,tm,on){const t=TNB.find(id);if(!t)return;const all=S.m.filter(m=>m.tid===id);TNB.setTeams(id,TNB.wrap(t).teamsAfter(tm,on,S.t.map(x=>x.id),all.map(m=>m.hid)));saveTn();render()}
const matchBusy=m=>!!m.done||(m.log||[]).length>0||(m.sb||[]).some(e=>!e.au)||(m.sl||[]).length>0||(m.ag||[]).length>0||(m.to||[]).length>0;
const tnFmt=id=>TNB.ruleId(id);
function tnPick(v){document.getElementById('f-tnn').style.display=v==='__new'?'block':'none';const f=tnFmt(v),el=document.getElementById('f-f');if(f&&el){el.value=f}
  const t=S.tn.find(x=>x.id===v),ids=t?tnTeams(t):[],ft=document.getElementById('f-t');
  if(ft&&ids.length&&!ids.includes(ft.value)){S.nt=ids[0];S.nf={a:document.getElementById('f-a').value,f:document.getElementById('f-f').value,d:document.getElementById('f-d').value,tn:v};render();return}
  nrStatus()}
function setTnFmt(id,v){if(!TNB.find(id))return;const old=TNB.setRule(id,v);
  if(v&&old&&v!==old)S.m.forEach(m=>{if(m.tid===id&&!matchBusy(m)&&ruleOf(m).id===old){m.fmt=v;m.rule=copy(getRule(v))}});
  save();saveTn();render()}
function addTn(){const n=document.getElementById('tn-n').value.trim();if(!n){alert('Enter a tournament name.');return}if(TNB.nameTaken(n)){alert('That tournament already exists.');return}const mts=myTeams(),teams=mts.length>1?[...document.querySelectorAll('.tn-tm:checked')].map(e=>e.value):mts.map(t=>t.id);if(!teams.length){alert('Choose the teams taking part.');return}newTn(n,(document.getElementById('tn-f')||{}).value,teams);S.tnform=false;render()}
function tnAddMatch(id,team){S.ntn=id;S.nf=null;if(team)S.nt=team;S.form=true;S.tnform=false;render();scrollTo(0,0)}
function renameTn(id){const t=S.tn.find(x=>x.id===id);if(!t)return;const n=prompt('Tournament name',t.name);if(n===null)return;const v=n.trim();if(!v)return;if(TNB.nameTaken(v,id)){alert('That tournament already exists.');return}TNB.rename(id,v);saveTn();render()}
function delTn(id){const t=S.tn.find(x=>x.id===id);if(!t)return;{const k=tnTeamIds(t,S.m.filter(m=>m.tid===id)).length;if(!confirm('Delete the tournament “'+t.name+'”'+(k>1?' for all its '+k+' teams':'')+'? Its matches stay and move to “No tournament”.'))return}S.m.forEach(m=>{if(m.tid===id)delete m.tid});TNB.remove(id);save();saveTn();render()}
function setTn(v){const m=get(S.cur);if(v==='__new'){const n=(prompt('New tournament name','')||'').trim();if(!n){render();return}m.tid=newTn(n,ruleOf(m).id,m.hid?[m.hid]:undefined).id}else if(v){m.tid=v;const f=tnFmt(v);if(f&&!matchBusy(m)&&ruleOf(m).id!==f){m.fmt=f;m.rule=copy(getRule(f))}}else delete m.tid;save();render()}
const tnOpts=sel=>`<option value="">No tournament</option>${S.tn.map(t=>`<option value="${t.id}"${sel===t.id?' selected':''}>${esc(t.name)}</option>`).join('')}`;
const sttOf=id=>(id&&STB.find(id))||null;
const sttRule=t=>{const r=t&&STB.wrap(t).rules(BOOK);return r?r.data():null};
/* ===== Tournaments (score table): group matches together, with the rules chosen for the tournament ===== */
const STD0=()=>({id:null,name:'',rule:''});
function newStt(){S.td=STD0();render();scrollTo(0,0)}
function editStt(id){const t=sttOf(id);if(!t)return;S.td={id:t.id,name:t.name,rule:t.rule||''};render();scrollTo(0,0)}
function syncStt(){const d=S.td,g=i=>document.getElementById(i);if(!d||!g('st-n'))return;d.name=g('st-n').value;d.rule=g('st-r').value}
function sttRulePick(){syncStt();render()}
function saveSttForm(){syncStt();const d=S.td;if(!d)return;const n=d.name.trim();
  if(!n){alert('Enter a tournament name.');return}
  if(STB.nameTaken(n,d.id)){alert('That tournament already exists.');return}
  const rid=d.rule&&BOOK.has(d.rule)?d.rule:'';
  if(d.id){if(sttOf(d.id)){STB.rename(d.id,n);STB.setRule(d.id,rid)}}else STB.create(n,rid);
  saveStt();S.td=null;render();scrollTo(0,0)}
function delStt(id){const t=sttOf(id);if(!t)return;const k=S.sm.filter(m=>m.tid===id).length;
  if(!confirm('Delete the tournament \u201c'+t.name+'\u201d? '+(k?'Its '+k+' match'+(k===1?'':'es')+' stay and are no longer grouped.':'')))return;
  S.sm.forEach(m=>{if(m.tid===id)delete m.tid});STB.remove(id);saveSM();saveStt();S.td=null;render();scrollTo(0,0)}
function sttForm(){const d=S.td,rules=allRules(),r=rules.find(x=>x.id===d.rule);
  const opts='<option value="">Choose later</option>'+rules.map(x=>`<option value="${esc(x.id)}"${x.id===d.rule?' selected':''}>${esc(x.name)}</option>`).join('');
  return`<div class="row sp"><button onclick="S.td=null;render()">Back</button>${d.id?`<button class="del" onclick="delStt('${d.id}')">Delete</button>`:''}</div><h1 style="margin-top:10px">${d.id?'Tournament':'New tournament'}</h1>
  <div class="card"><label for="st-n">Name</label><input id="st-n" autocomplete="off" value="${esc(d.name)}" placeholder="Tournament name"><label for="st-r">Rules</label><select id="st-r" onchange="sttRulePick()">${opts}</select>${r&&r.pts?`<div class="mut" style="margin-top:8px;white-space:pre-line">Tournament points: ${esc(r.pts)}</div>`:'<div class="mut" style="margin-top:8px">Rule sets are created on the Rules tab, where you can also describe how teams earn points.</div>'}</div>
  <div style="margin-top:14px"><button class="pri" onclick="saveSttForm()">Save tournament</button></div>`}
function sttList(){if(S.td)return sttForm();
  const L=STB.sortedByName();
  return`<div class="row sp"><h1 style="margin:0">Tournaments</h1><button class="pri" onclick="newStt()">New tournament</button></div>`+(L.length?L.map(t=>{const n=S.sm.filter(m=>m.tid===t.id).length,r=sttRule(t);
    return`<div class="card"><b>${esc(t.name)}</b><div class="mut">${r?esc(r.name):'No rules chosen'} \u00b7 ${n} match${n===1?'':'es'}</div>${r&&r.pts?`<div class="mut" style="margin-top:4px;white-space:pre-line">${esc(r.pts)}</div>`:''}<div class="row" style="margin-top:8px"><button class="pri" onclick="newSMT('${t.id}')">New match</button><button onclick="editStt('${t.id}')">Edit</button><button class="del" onclick="delStt('${t.id}')">Delete</button></div></div>`}).join(''):`<div class="card"><b>No tournaments yet.</b><div class="mut">Create a tournament to group its matches together. Choose its rules once and each new match in the tournament starts with them.</div></div>`)}
function bySt(L,fn){const gs=STB.sortedByName().map(t=>[t,L.filter(m=>m.tid===t.id)]).filter(g=>g[1].length);
  if(!gs.length)return L.map(fn).join('');const rest=L.filter(m=>!sttOf(m.tid));
  return gs.map(([t,ms])=>`<h2 style="margin:16px 0 6px">${esc(t.name)}</h2>`+ms.map(fn).join('')).join('')+(rest.length?`<h2 style="margin:16px 0 6px">No tournament</h2>`+rest.map(fn).join(''):'')}

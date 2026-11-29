/* legacy pieces for Player (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
const ROLES=Player.roles();
const pTm=(p,t)=>new Player(p).teamData(t);
const pNum=(p,t)=>new Player(p).number(t),pRole=(p,t)=>new Player(p).role(t),tv=(p,t)=>new Player(p).view(t);
const prefsOf=p=>new Player(p).preferences();
function freezeTm(p){new Player(p).freeze()}
function syncPrimary(p){new Player(p).syncPrimary()}
function prefSlots(cur){return`<div id="pf-box">${[0,1,2,3,4,5].map(i=>`<div class="row" id="pf-row${i}" style="margin-top:6px;flex-wrap:nowrap;align-items:center${i>cur.length?';display:none':''}"><span class="mut" style="width:64px;flex:none">${ordn(i)}</span><select id="pf-s${i}" class="pf-r" aria-label="${ordn(i)} preferred role" style="flex:1" onchange="pfChg()"><option value="">${i?'None':'Choose a role'}</option>${ROLES.map(r=>`<option${cur[i]===r?' selected':''}>${r}</option>`).join('')}</select></div>`).join('')}</div>`}
function pfChg(){const sel=[...document.querySelectorAll('.pf-r')];if(!sel.length)return;const vals=[];sel.forEach(e=>{if(e.value&&!vals.includes(e.value))vals.push(e.value)});
  sel.forEach((e,i)=>{e.value=vals[i]||'';const row=document.getElementById('pf-row'+i);if(row)row.style.display=i<=vals.length?'':'none';[...e.options].forEach(o=>{o.disabled=!!o.value&&vals.includes(o.value)&&o.value!==vals[i]})});
  const pr=document.getElementById('p-r'),o=pr&&pr.querySelector('option[value="__pref"]');if(o)o.textContent=vals[0]?'First preference ('+vals[0]+')':'First preference (none set)'}
function roleOptsHtml(ed,tid){const pf=ed?prefsOf(ed):[],er=ed?pRole(ed,tid):'';return`<option value="__pref"${ed?'':' selected'}>${pf[0]?'First preference ('+esc(pf[0])+')':'First preference (none set)'}</option><option value=""${ed&&!er?' selected':''}>None</option>${ROLES.map(r=>`<option${ed&&er===r?' selected':''}>${r}</option>`).join('')}`}
function savePlayer(){
  const v=id=>document.getElementById(id).value.trim();
  const name=v('p-n');if(!name){alert('Enter the player’s name.');return}
  const num=v('p-#'),prefs=[...document.querySelectorAll('.pf-r')].map(e=>e.value).filter((x,i,a)=>x&&a.indexOf(x)===i),rv=v('p-r'),role=rv==='__pref'?(prefs[0]||''):rv;
  if(num!==''&&Player.numberTaken(S.p,S.team,num,S.edit)&&!confirm('Another player already wears #'+num+' in this team. Save anyway?'))return;
  const chk=[...document.querySelectorAll('.pt-also:checked')].map(e=>e.value),cands=[...document.querySelectorAll('.pt-also')].map(e=>e.value);
  if(S.edit&&S.edit!=='new')new Player(S.p.find(p=>p.id===S.edit)).applyEdit({name,prefs,teamId:S.team,num,role,checked:chk,candidates:cands});
  else S.p.push(Player.create({teamId:S.team,name,prefs,num,role,also:chk}));
  saveP();S.edit=null;render()}
function shareIn(id){const p=S.p.find(p=>p.id===id);if(!p||inTeam(p,S.team))return;new Player(p).shareWith(S.team);saveP();render()}
function editPlayer(id){S.edit=id;render();pfChg();const el=document.getElementById('p-n');if(el)el.focus()}
function archivePlayer(id,on){const p=S.p.find(p=>p.id===id);if(!p)return;new Player(p).archive(on);saveP();S.edit=null;render()}
function delPlayer(id){const p=S.p.find(p=>p.id===id),M=[p.teamId,...(p.also||[])];
  if(M.length>1){if(confirm('Remove '+p.name+' from this team? They stay in their other teams with all their stats.')){new Player(p).leaveTeam(S.team,true);saveP();S.edit=null;render()}return}
  if(confirm('Remove '+p.name+' from the roster for good? Past matches keep their own copy, but their stats are then grouped by name only. Archive instead to keep their stats.')){S.p=S.p.filter(x=>x.id!==id);saveP();S.edit=null;render()}}
const canRoleEdit=m=>!m.done&&(!matchBusy(m)||!setBusy(m,m.n));

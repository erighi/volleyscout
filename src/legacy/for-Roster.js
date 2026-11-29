/* legacy pieces for Roster (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
function nrSel(){const sel=document.getElementById('f-t'),tid=(sel&&sel.value)||(myTeam()||{}).id;return[...document.querySelectorAll('.nr:checked')].map(e=>tv(S.p.find(p=>p.id===e.value),tid))}
function nrStatus(){const el=document.getElementById('nr-st'),f=document.getElementById('f-f');if(!el||!f)return;
  const L=nrSel(),rl=getRule(f.value),fv=rl.roster,c=cnt(L);const rt=document.getElementById('f-rt');if(rt)rt.textContent=ruleText(rl);el.textContent=fv?`${c.pl} of 12 players, ${c.lib} of 2 liberos`:`${L.length} attending`;el.style.color=over({rule:rl},L)?'var(--bad)':''}
function luSet(s,i,f,v){const m=get(S.cur),L=m.lu[s],t=L.map(x=>({...x}));if(matchBusy(m)&&!(f==='role'&&canRoleEdit(m)))return;t[i][f]=v.trim();
  if(f==='role'&&over(m,t)){alert(over(m,t));render();return}
  if(f==='role'&&matchBusy(m)&&v.trim()!==(L[i].role||'')){m.rs=m.rs||{};for(let si=0;si<m.n;si++)if(!m.rs[si])m.rs[si]=Object.fromEntries(L.filter(x=>x.role).map(x=>[x.pid,x.role]))}
  L[i][f]=v.trim();save();render()}
function unplace(m,pid){Roster.unplace(m.st,pid)}
function luDel(s,i){const m=get(S.cur);if(matchBusy(m))return;unplace(m,m.lu[s][i].pid);m.lu[s].splice(i,1);save();render()}
function luToggle(s,pid,on){const m=get(S.cur),L=m.lu[s];if(matchBusy(m)){render();return}
  if(on){const p0=S.p.find(p=>p.id===pid),tid=s==='h'?m.hid:m.aid,p=tv(p0,tid),t=[...L,{role:p.role}];if(over(m,t)){alert(over(m,t)+' Remove someone first or change a role.');render();return}
    L.push({pid:p.id,name:p.name,num:p.num,role:p.role})}
  else{unplace(m,pid);m.lu[s]=L.filter(x=>x.pid!==pid)}
  save();render()}
function luGuest(s){const m=get(S.cur);if(matchBusy(m))return;const n=(prompt('Player name')||'').trim();if(!n)return;const num=(prompt('Shirt number (optional)')||'').trim();
  const t=[...m.lu[s],{role:''}];if(over(m,t)){alert(over(m,t));return}
  m.lu[s].push({pid:'g'+Date.now().toString(36),name:n,num,role:''});save();render()}
function luRow(s,x,i,lead,rm,lk,lkr){return`<div class="row" style="margin-top:8px;flex-wrap:nowrap">${lead}<input aria-label="Shirt number for ${esc(x.name)}" style="width:60px" inputmode="numeric" maxlength="3" value="${esc(x.num)}" onchange="luSet('${s}',${i},'num',this.value)"${lk?' disabled':''}><select aria-label="Role for ${esc(x.name)}" style="width:auto;max-width:42%" onchange="luSet('${s}',${i},'role',this.value)"${(lkr===undefined?lk:lkr)?' disabled':''}><option value="">None</option>${ROLES.map(r=>`<option${x.role===r?' selected':''}>${r}</option>`).join('')}</select>${rm?`<button aria-label="Remove ${esc(x.name)}" onclick="luDel('${s}',${i})"${lk?' disabled':''}>✕</button>`:''}</div>`}
function luHtml(m,s){const lk=matchBusy(m),lkr=!canRoleEdit(m),inj=injured(m),L=m.lu[s],id=s==='h'?m.hid:m.aid,fv=ruleRoster(ruleOf(m)),c=cnt(L),ro=S.p.filter(p=>inTeam(p,id)&&(!p.arch||L.some(x=>x.pid===p.id))).map(p=>tv(p,id)).sort(Roster.compare);
  const st=fv?`${c.pl} of 12 players, ${c.lib} of 2 liberos${c.lib<1?'. Add at least 1 libero.':''}`:`${L.length} attending`;
  let h=`<div style="border-top:1px solid var(--line);margin-top:12px;padding-top:10px"><div class="row sp"><b>${esc(s==='h'?m.home:m.away)}</b><span class="mut" ${over(m,L)||(fv&&c.lib<1)?'style="color:var(--bad)"':''}>${st}</span></div>`;
  ro.forEach(p=>{const i=L.findIndex(x=>x.pid===p.id);const lead=`<label style="display:flex;gap:8px;align-items:center;color:var(--fg);font-size:16px;margin:0;flex:1;min-width:0"><input type="checkbox" style="width:22px;height:22px;flex:none" ${i>=0?'checked':''}${lk?' disabled':''} onchange="luToggle('${s}','${p.id}',this.checked)"><span style="overflow-wrap:anywhere">${esc(p.name)}${inj.has(p.id)?' <span class="mut">(injured, out for the match)</span>':''}</span></label>`;
    h+=i>=0?luRow(s,L[i],i,lead,false,lk,lkr):`<div class="row" style="margin-top:8px">${lead}<span class="mut">${p.num?'#'+esc(p.num):''}</span></div>`});
  L.forEach((x,i)=>{if(!ro.some(p=>p.id===x.pid))h+=luRow(s,x,i,`<span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(x.name)}</span>`,true,lk,lkr)});
  if(!ro.length&&!L.length)h+=`<div class="mut" style="margin-top:6px">No saved players for this team yet.</div>`;
  return h+`<button style="margin-top:10px" onclick="luGuest('${s}')"${lk?' disabled':''}>Add a player not on the roster</button></div>`}
const teamSigned=(m,t)=>new Roster(m).signed(t);
const teamDone=(m,t)=>new Roster(m).done(t);
const rosterDone=m=>new Roster(m).bothDone();
function rxNext(){const x=S.rx,m=x&&S.sm.find(q=>q.id===x.id);if(!m)return;const t=x.pv,o=oppT(t);x.pv=null;
  if(rosterDone(m)){S.rx=null;openToss(m.id);return}
  if(!teamDone(m,o))x.t=o;scrollTo(0,0);render()}
/* ===== Roster step (one team at a time) ===== */
function rxSide(m,t){return new Roster(m).editorRows(t)}
function openRoster(id,t){const m=S.sm.find(x=>x.id===id);if(!m)return;S.sg=null;S.sx=null;S.ts=null;S.mv={id,step:'roster'};
  const tt=t||(S.rx&&S.rx.id===id?S.rx.t:null)||(teamReady(m.a)&&!teamReady(m.b)?'b':'a');
  S.rx={id,t:tt,a:rxSide(m,'a'),b:rxSide(m,'b')};render();scrollTo(0,0)}
function syncRx(){const x=S.rx,g=i=>document.getElementById(i);if(!x)return;const t=x.t;if(!g('rx-'+t+'-0-n'))return;
  x[t].pl=x[t].pl.map((p,i)=>({n:g('rx-'+t+'-'+i+'-n').value,name:g('rx-'+t+'-'+i+'-m').value}));x[t].lb=x[t].lb.map((p,i)=>({n:g('rx-'+t+'-L'+i+'-n').value,name:g('rx-'+t+'-L'+i+'-m').value}));
  const r=document.querySelector('input[name="rx-'+t+'-cap"]:checked');x[t].cap=r?+r.value:-1}
function commitTeam(ask){syncRx();const x=S.rx,m=S.sm.find(q=>q.id===x.id);if(!m)return false;if(editLocked(m,'roster')){alert('The set has started, so the rosters can no longer be changed.');return false}const t=x.t,nm=m[t].name;
  const r=Roster.build(x[t],nm);if(r.error){alert(r.error);return false}const L=r.list;
  if(ask&&teamReady({pl:L})&&!L.some(p=>p.lib)&&!confirm(nm+' has no libero. Continue without one?'))return false;
  if(new Roster(m).replace(t,L))alert(nm+': the roster changed, so its signature was removed. Please sign again.');saveSM();x[t]=rxSide(m,t);return true}
function rxTeam(t){const x=S.rx;if(!x||x.t===t)return;if(!commitTeam(false))return;x.t=t;render();scrollTo(0,0)}
function saveRoster(){const x=S.rx,m=x&&S.sm.find(q=>q.id===x.id);if(!m)return;if(!commitTeam(true))return;const t=x.t,o=t==='a'?'b':'a';
  if(rosterDone(m)){S.rx=null;openToss(m.id);return}
  if(teamReady(m[t])&&!teamSigned(m,t)){alert(m[t].name+' roster saved. Now the team signs below.');render();return}
  if(teamDone(m,t)&&!teamDone(m,o)){alert(m[t].name+' roster saved. Now enter the '+m[o].name+' roster.');x.t=o;render();scrollTo(0,0);return}
  alert(m[t].name+' roster saved. It is complete with at least 6 players and a captain.');render()}
const teamReady=t=>Roster.isReady(t),rosterReady=m=>new Roster(m).bothReady();

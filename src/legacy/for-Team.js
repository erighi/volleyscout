/* legacy pieces for Team (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
const myTeam=()=>TMB.mine();
const myTeams=()=>TMB.mineAll(),inTeam=(p,id)=>Team.hasMember(p,id);
const tmOf=m=>m.tm&&typeof m.tm.acc==='number'?m.tm:null;
const teamByName=n=>TMB.byName(n);
function ensureTeam(n){const k=S.t.length,t=TMB.ensure(n);if(S.t.length>k)saveT();return t}
function addTeam(){const n=document.getElementById('tm-n').value.trim();if(!n){alert('Enter a team name.');return}
  if(teamByName(n)){alert('That team already exists.');return}
  const mine=S.tab==='teams';
  const t=TMB.add(n,mine);saveT();S.tform=false;S.team=t.id;render()}
function openTeam(id){S.team=id;S.edit=null;render();scrollTo(0,0)}
function toggleMine(){const on=TMB.toggleMine(S.team);S.tab=on?'teams':'opps';saveT();render()}
function renameTeam(){const t=S.t.find(t=>t.id===S.team);const n=prompt('Team name',t.name);if(n&&n.trim()){TMB.rename(t.id,n.trim());saveT();render()}}
function delTeam(){const t=S.t.find(t=>t.id===S.team);if(confirm('Delete '+t.name+' and its roster? Matches already logged keep their data.')){S.p=S.p.filter(p=>!inTeam(p,t.id)||new Player(p).leaveTeam(t.id,false));TMB.remove(t.id);S.team=null;saveP();saveT();render()}}

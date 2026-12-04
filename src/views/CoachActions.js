/**
 * CoachActions (views): what the coach's buttons do. Each action changes the data, saves it and draws the page again;
 * the forms read their fields from the page. The actions get `d` (what the old code still owns) as first parameter:
 * {S, TMB, render, saveP, saveT}. The page calls them through the `Coach` object in src/legacy/for-CoachView.js.
 *
 * Moved here (1.66.15, slice 6): the team and player actions: addTeam, delTeam, openTeam, toggleMine, renameTeam,
 *   editPlayer, shareIn, archivePlayer, savePlayer, delPlayer, and the role pickers pfChg, prefSlots, roleOptsHtml.
 */
class CoachActions {
  /** a new team (mine on the Teams tab, an opponent on the Opponents tab) from the name field */
  static addTeam(d) {const n=document.getElementById('tm-n').value.trim();if(!n){alert('Enter a team name.');return}
    if(d.TMB.byName(n)){alert('That team already exists.');return}
    const mine=d.S.tab==='teams';
    const t=d.TMB.add(n,mine);d.saveT();d.S.tform=false;d.S.team=t.id;d.render()}
  /** delete the open team with its roster (after asking); players who also play for other teams stay */
  static delTeam(d) {const t=d.S.t.find(t=>t.id===d.S.team);if(confirm('Delete '+t.name+' and its roster? Matches already logged keep their data.')){d.S.p=d.S.p.filter(p=>!Team.hasMember(p,t.id)||new Player(p).leaveTeam(t.id,false));d.TMB.remove(t.id);d.S.team=null;d.saveP();d.saveT();d.render()}}
  static openTeam(d, id) {d.S.team=id;d.S.edit=null;d.render();scrollTo(0,0)}
  /** mine or opponent: the team moves to the other tab */
  static toggleMine(d) {const on=d.TMB.toggleMine(d.S.team);d.S.tab=on?'teams':'opps';d.saveT();d.render()}
  static renameTeam(d) {const t=d.S.t.find(t=>t.id===d.S.team);const n=prompt('Team name',t.name);if(n&&n.trim()){d.TMB.rename(t.id,n.trim());d.saveT();d.render()}}
  /** open the player form ('new' for a new player) and put the cursor in the name field */
  static editPlayer(d, id) {d.S.edit=id;d.render();CoachActions.pfChg();const el=document.getElementById('p-n');if(el)el.focus()}
  /** add a player of another of my teams to the open team */
  static shareIn(d, id) {const p=d.S.p.find(p=>p.id===id);if(!p||Team.hasMember(p,d.S.team))return;new Player(p).shareWith(d.S.team);d.saveP();d.render()}
  static archivePlayer(d, id, on) {const p=d.S.p.find(p=>p.id===id);if(!p)return;new Player(p).archive(on);d.saveP();d.S.edit=null;d.render()}
  /** save the player form: a new player or the changes to the one being edited */
  static savePlayer(d) {
    const v=id=>document.getElementById(id).value.trim();
    const name=v('p-n');if(!name){alert('Enter the player’s name.');return}
    const num=v('p-#'),prefs=[...document.querySelectorAll('.pf-r')].map(e=>e.value).filter((x,i,a)=>x&&a.indexOf(x)===i),rv=v('p-r'),role=rv==='__pref'?(prefs[0]||''):rv;
    if(num!==''&&Player.numberTaken(d.S.p,d.S.team,num,d.S.edit)&&!confirm('Another player already wears #'+num+' in this team. Save anyway?'))return;
    const chk=[...document.querySelectorAll('.pt-also:checked')].map(e=>e.value),cands=[...document.querySelectorAll('.pt-also')].map(e=>e.value);
    if(d.S.edit&&d.S.edit!=='new')new Player(d.S.p.find(p=>p.id===d.S.edit)).applyEdit({name,prefs,teamId:d.S.team,num,role,checked:chk,candidates:cands});
    else d.S.p.push(Player.create({teamId:d.S.team,name,prefs,num,role,also:chk}));
    d.saveP();d.S.edit=null;d.render()}
  /** remove a player from this team (they stay in their other teams) or from the roster for good (after asking) */
  static delPlayer(d, id) {const p=d.S.p.find(p=>p.id===id),M=[p.teamId,...(p.also||[])];
    if(M.length>1){if(confirm('Remove '+p.name+' from this team? They stay in their other teams with all their stats.')){new Player(p).leaveTeam(d.S.team,true);d.saveP();d.S.edit=null;d.render()}return}
    if(confirm('Remove '+p.name+' from the roster for good? Past matches keep their own copy, but their stats are then grouped by name only. Archive instead to keep their stats.')){d.S.p=d.S.p.filter(x=>x.id!==id);d.saveP();d.S.edit=null;d.render()}}
  /** the preferred roles chosen so far: no repeats, the next picker shows when one is chosen, and the form's "first preference" line follows */
  static pfChg() {const sel=[...document.querySelectorAll('.pf-r')];if(!sel.length)return;const vals=[];sel.forEach(e=>{if(e.value&&!vals.includes(e.value))vals.push(e.value)});
    sel.forEach((e,i)=>{e.value=vals[i]||'';const row=document.getElementById('pf-row'+i);if(row)row.style.display=i<=vals.length?'':'none';[...e.options].forEach(o=>{o.disabled=!!o.value&&vals.includes(o.value)&&o.value!==vals[i]})});
    const pr=document.getElementById('p-r'),o=pr&&pr.querySelector('option[value="__pref"]');if(o)o.textContent=vals[0]?'First preference ('+vals[0]+')':'First preference (none set)'}
  /** the six preferred-role pickers (the unused ones hidden) */
  static prefSlots(cur) {return`<div id="pf-box">${[0,1,2,3,4,5].map(i=>`<div class="row" id="pf-row${i}" style="margin-top:6px;flex-wrap:nowrap;align-items:center${i>cur.length?';display:none':''}"><span class="mut" style="width:64px;flex:none">${Fmt.ordinal(i)}</span><select id="pf-s${i}" class="pf-r" aria-label="${Fmt.ordinal(i)} preferred role" style="flex:1" onchange="Coach.pfChg()"><option value="">${i?'None':'Choose a role'}</option>${Player.roles().map(r=>`<option${cur[i]===r?' selected':''}>${r}</option>`).join('')}</select></div>`).join('')}</div>`}
  /** the role options of the player form: first preference, none, then the roles; `ed` is the player being edited */
  static roleOptsHtml(ed, tid) {const pf=ed?new Player(ed).preferences():[],er=ed?new Player(ed).role(tid):'';return`<option value="__pref"${ed?'':' selected'}>${pf[0]?'First preference ('+Html.esc(pf[0])+')':'First preference (none set)'}</option><option value=""${ed&&!er?' selected':''}>None</option>${Player.roles().map(r=>`<option${ed&&er===r?' selected':''}>${r}</option>`).join('')}`}
}

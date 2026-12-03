/* legacy pieces for App (app), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
const VER=App.versionHtml();
Feedback.load();
function renderCoach(){
  const m=S.cur&&get(S.cur);
  document.getElementById('app').innerHTML=(m?CoachView.matchView(cvDep(),m):S.tab==='stats'?CoachView.statsView(cvDep()):S.tab==='settings'?settingsView():S.tab==='teams'||S.tab==='opps'?CoachView.teamsView(cvDep()):CoachView.listView(cvDep()))+VER;
  ['matches','teams','stats','settings'].forEach(t=>{const b=document.getElementById('t-'+t);if((S.tab===t||(t==='teams'&&S.tab==='opps'))&&!m)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});nrStatus();applyFx()}
const NAV_COACH=App.navHtml('coach');
const NAV_SCORER=App.navHtml('scorer');
function setApp(m){App.setMode(m);ROUTER.chooseMode(m);render();scrollTo(0,0)}
function changeView(){App.setMode(null);ROUTER.changeMode();render();scrollTo(0,0)}
function goS(t){ROUTER.goScorer(t);render();scrollTo(0,0)}
function pickView(){const b=(k,t,d)=>`<button onclick="setApp('${k}')" style="display:block;width:100%;text-align:left;padding:16px;margin:12px 0;font-size:16px"><b style="font-size:18px">${t}</b><div class="mut" style="margin-top:4px">${d}</div></button>`;
  return`<h1>VolleyScout</h1><div class="mut">Choose how this device will be used. The choice is remembered. You can change it later in Settings.</div>${b('coach','Coach view','Your own team: roster, line-ups, rotation, substitutions and scouting.')}${b('scorer','Score table','Official scoring of a match between two teams. Set the match up in advance, then score it.')}`}
function renderScorer(){const t=S.stab;
  document.getElementById('app').innerHTML=(t==='rules'?(S.rd?ruleForm():'<h1>Rules</h1>'+rulesHtml()):t==='settings'?scorerSettings():t==='tournaments'?sttList():scorerMatches())+VER;
  ['matches','tournaments','rules','settings'].forEach(k=>{const b=document.getElementById('t-s'+k);if(!b)return;if(t===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});fitSheet();fitCrumbs();sgBind()}
function render(){const nav=document.getElementById('mainnav'),app=document.getElementById('app');
  const appMode=App.mode();
  if(appMode===null){nav.style.display='none';app.innerHTML=pickView()+VER;return}
  nav.style.display='';
  if(appMode==='scorer'){if(nav.dataset.m!=='s'){nav.innerHTML=NAV_SCORER;nav.dataset.m='s'}renderScorer();return}
  if(nav.dataset.m!=='c'){nav.innerHTML=NAV_COACH;nav.dataset.m='c'}
  renderCoach()}
/* called by App.start() while the screens still live here */
function legacyStart(){render()}

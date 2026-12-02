/**
 * CoachView (views): The coach view: teams, matches, scouting, statistics. Uses the same domain classes as the score table.
 *
 * Still in src/legacy/for-CoachView.js, to move here (since 1.66.6, the scouting cards are class methods below):
 *   S, togglePM, subCard, toggleTimer, byNum, snap, get, sc, target, go, open_, endPopup, cnt, over, setDate, setFmt, rosterView, reAuto, setSetView, f5Card, pastSetView, listPick, sideList, setView, tabsHtml, listView, toggleLM, matchView, teamsView, statsView
 */
class CoachView extends View {
  /** the sections shown at the bottom of the screen */
  tabs() { return [['teams', 'Teams'], ['matches', 'Matches'], ['stats', 'Stats'], ['settings', 'Settings']]; }
  /** the Settings groups this view shows (the groups themselves are shared, see SettingsPage) */
  settingsGroups() { return ['app', 'sct', 'rul', 'grd', 'bak']; }

  /* scouting cards and timeout boxes (slice 1, 1.66.6). d = {curLU, ruleTO, ruleOf, ruleMin, tmOf, lvlHead, actRow, pieBox, libsOf, alOf, SC} */
  static G(k) {return k==='--'?'<span class="dd" role="img" aria-label="minus minus"><i></i><i></i></span>':Html.esc(k)}
  static pnum(m,pid) {const e=m.lu.h.find(x=>x.pid===pid);return e?(e.num?'#'+Html.esc(e.num):Html.esc(e.name)):'?'}
  static libCard(d, m) {const L=d.libsOf(m);if(!L.length||m.done)return'';const al=d.alOf(m),cl=d.curLU(m,m.n),on=cl.pos.find(id=>L.some(x=>x.pid===id)),back=on&&(cl.was[on]||[]).slice(-1)[0];
  return`<div class="card"><div class="row sp"><b>Libero</b><div class="seg" role="group" aria-label="Auto libero">${[[true,'Auto on'],[false,'Auto off']].map(([v,l])=>`<button aria-pressed="${al.on===v}" onclick="setAL('on',${v})">${l}</button>`).join('')}</div></div><div class="mut" style="margin:6px 0">${al.on?'Swaps for '+Html.esc(al.role)+'. ':''}${on?CoachView.pnum(m,on)+' is on court.':'The libero is off court.'} Libero swaps are not counted as substitutions.</div>${on&&back&&!cl.pos.includes(back)?`<button onclick="libOut()">Libero off, ${CoachView.pnum(m,back)} back on</button>`:''}</div>`}
  static panelBox(h) {return h.replace('<div class="card">','<div style="margin-top:10px;border-top:1px solid var(--line);padding-top:10px">')}
  static subLog(m) {const mine=(m.sb||[]).filter(x=>x.s===m.n);return mine.map(x=>`<div class="mut" style="margin-top:4px">${CoachView.pnum(m,x.in)} in for ${CoachView.pnum(m,x.out)}${x.r?' as '+Html.esc(x.r):''} at ${x.sc[0]}–${x.sc[1]}${x.lib?' (libero swap, not counted)':''}${x.em?' (emergency change, not counted)':''}</div>`).join('')}
  static homePts(m) {const L=Settings.level()==='adv'?ScoutStats.pointTypesHome().filter(x=>x[0]!=='kill'):ScoutStats.pointTypesHome();return`<div class="pts h" style="margin-top:14px;grid-template-columns:repeat(${L.length},1fr)"><div class="mut" style="grid-column:1/-1">Point for ${Html.esc(m.home)}</div>${L.map(([k,l])=>`<button onclick="point('h','${k}')">${l}</button>`).join('')}</div>`}
  static lockBtns(h) {return h.replace(/<button /g,'<button disabled ')}
  static serveGate(d, m) {if(m.done)return false;const cl=d.curLU(m,m.n);if(!cl.serving||!cl.pos[0])return false;const sl=m.sl||[],ls=sl[sl.length-1];return!(ls&&ls.s===m.n&&ls.at===m.log.length)}
  static gateBtns(d, m,h) {return CoachView.serveGate(d,m)?CoachView.lockBtns(h):h}
  static serveCard(d, m) {const cl=d.curLU(m,m.n);if(m.done)return'';const adv=Settings.level()==='adv';if(!cl.serving||!cl.pos[0])return`<div class="card">${d.lvlHead('Scouting')}${adv?d.actRow():''}${CoachView.homePts(m)}</div>`;
  const L=m.log.length,sl=m.sl||[],ls=sl[sl.length-1],rated=ls&&ls.s===m.n&&ls.at===L,e=m.lu.h.find(x=>x.pid===cl.pos[0]),who=e?(e.num?'#'+Html.esc(e.num)+' ':'')+Html.esc(e.name):'';
  if(rated){const g=d.SC().find(x=>x.k===ls.g);return`<div class="card">${d.lvlHead('Serve'+(who?': '+who:''))}<div class="mut">Graded <b>${CoachView.G(ls.g)}</b>${g?' ('+Html.esc(g.n)+')':''}. Now record how the rally ended.</div>${adv?d.actRow():''}${CoachView.homePts(m)}</div>`}
  return`<div class="card">${d.lvlHead('Serve'+(who?': '+who:''))}<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px">${d.SC().map(x=>`<button aria-label="${Html.esc(x.k)} ${Html.esc(x.n)}: ${Html.esc(x.d)}" style="min-height:64px;padding:6px 2px;line-height:1.1${x.k==='--'?';border-color:var(--bad)':x.k==='++'?';border-color:var(--good)':''}" onclick="serve('${x.k}')"><span class="num" style="font-size:26px;display:block">${CoachView.G(x.k)}</span><span style="font-size:11px">${Html.esc(x.n)}</span></button>`).join('')}</div><div class="mut" style="margin-top:8px">Grade the serve first. The other scouting buttons unlock after.</div><details style="margin-top:8px"><summary class="mut" style="cursor:pointer">What do the grades mean?</summary>${d.SC().map(x=>`<div class="mut" style="margin-top:4px"><b>${CoachView.G(x.k)}</b> ${Html.esc(x.d)}</div>`).join('')}</details>${adv?CoachView.lockBtns(d.actRow()):''}${CoachView.lockBtns(CoachView.homePts(m))}</div>`}
  static compactTop(d, m,x,y) {const n=d.ruleTO(d.ruleOf(m));
  const box=(t,nm,v)=>{const used=(m.to||[]).filter(e=>e.s===m.n&&e.t===t);
    return`<div><div class="side ${t} cs"><div class="nm">${Html.esc(nm)}</div><div class="num">${v}</div></div>${n&&!m.done?`<div class="tob ${t}" role="group" aria-label="${Html.esc(nm)} timeouts"><span>Timeouts</span><div class="cto">${Array.from({length:n},(_,i)=>{const e=used[i];return`<label class="tk"><input type="checkbox"${e?' checked':''} aria-label="${Html.esc(nm)} timeout ${i+1}${e?', called at '+e.sc[0]+' '+e.sc[1]:', not used'}" onchange="callTO('${t}',${i})"></label>`}).join('')}</div></div>`:''}</div>`};
  return`<div class="cmp"><div class="cmp-pie">${d.pieBox(m)}</div><div class="cmp-side"><div aria-live="polite" style="display:flex;flex-direction:column;gap:10px">${box('h',m.home,x)}${box('a',m.away,y)}</div>${n&&!m.done?`<div class="mut" style="font-size:12px">Tick a box to record a timeout, untick to remove it. The score at each timeout is in the report at the bottom of the page.</div>`:''}</div></div>`}
  static toReport(m) {const L=m.to||[];if(!L.length)return'';const top=Math.max(m.n,...L.map(e=>e.s));
  const rows=Array.from({length:top+1},(_,si)=>L.filter(e=>e.s===si).map(e=>`<tr><td>Set ${si+1}</td><td>${Html.esc(e.t==='h'?m.home:m.away)}</td><td>${e.sc[0]}–${e.sc[1]}</td></tr>`).join('')).join('');
  return`<h2>Timeouts</h2><div class="card sc"><table><tr><th>Set</th><th>Called by</th><th>Score</th></tr>${rows}</table><div class="mut" style="font-size:13px;margin-top:6px">Score when the timeout was recorded: ${Html.esc(m.home)} first, then ${Html.esc(m.away)}.</div></div>`}
  static toBoxes(d, m) {const n=d.ruleTO(d.ruleOf(m));if(!n||m.done)return'';
  const col=(t,nm)=>{const used=(m.to||[]).filter(e=>e.s===m.n&&e.t===t),c=t==='h'?'var(--home)':'var(--away)';
    return`<div style="flex:1;min-width:0"><div class="mut" style="font-size:13px;margin-bottom:4px;overflow-wrap:anywhere">${Html.esc(nm)}</div><div class="row" style="gap:6px;flex-wrap:nowrap">${Array.from({length:n},(_,i)=>{const e=used[i];return`<button aria-pressed="${!!e}" aria-label="${Html.esc(nm)} timeout ${i+1}${e?', called at '+e.sc[0]+' '+e.sc[1]:', not used'}" style="flex:1;min-width:0;min-height:46px;padding:4px;border-color:${c}${e?';background:'+c+';color:var(--onc);font-weight:600':''}" onclick="callTO('${t}',${i})">${e?e.sc[0]+'–'+e.sc[1]:''}</button>`}).join('')}</div></div>`};
  return`<div style="margin:10px 0"><div class="mut" style="margin-bottom:4px">Timeouts, set ${m.n+1}. Tap a box to record one, tap it again to remove it.</div><div class="row" style="gap:12px;align-items:flex-start;flex-wrap:nowrap">${col('h',m.home)}${col('a',m.away)}</div></div>`}
  static elapsed(d, m) {const t=d.tmOf(m);return t?t.acc+(t.run?Date.now()-t.run:0):0}
  static timeLeft(d, m) {const n=d.ruleMin(d.ruleOf(m));return n?n*60000-CoachView.elapsed(d,m):Infinity}
}

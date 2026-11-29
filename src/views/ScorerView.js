/**
 * ScorerView (views): The score table view: matches, tournaments, rules, settings, scoreboard and scoresheet.
 *
 * Moved here (1.65.7, stage A): the three dialogs of the scoreboard, as static methods that get `d` (what the old code
 * still owns: {ui, lib, render, state, subOpts, toLeft, capNeed, sub, to, leave}) as first parameter:
 *   substitution (subAsk, subPick, subCancel, subConfirm), timeout (toAsk, toCancel, toConfirm),
 *   player leaving (lvOpen, lvWho, lvBack, lvReason).
 * Moved here (1.65.8, slice 2): the step pages: showStep, openMatch, goStep, matchRO, rosterRO, tossRO, lockedM.
 * Still in legacy, proposed to move here (rosterViewS, scorerMatches, tossView, libLine, openBoard, lineupView,
 *   openSign, signView, openSetView, scSetView, scPn, boardView).
 */
class ScorerView extends View {
  /* the open match of the score table (throws like the old code when no match is open) */
  static cur(d) { return d.lib.scoreMatches.find(x => x.id === d.ui.mv.id); }
  /* substitution dialog */
  static subAsk(d, t) { const m = ScorerView.cur(d); if (!m || (t !== 'a' && t !== 'b')) return; const set = SetPlay.current(m); if (!SetPlay.isOpen(m, set)) return; if (!d.subOpts(m, set, t, d.state(m, m.cur || 0)).outs.length) return; d.ui.sbq = { id: m.id, t, out: null, inn: null }; d.render(); const b = document.getElementById('sb-c'); if (b) b.focus(); }
  static subPick(d, k, x) { const q = d.ui.sbq; if (!q) return; if (k === 'o') { q.out = x; q.inn = null; q.cap = null; const m = ScorerView.cur(d); if (m) { const ins = d.subOpts(m, SetPlay.current(m), q.t, d.state(m, m.cur || 0)).ins[String(x)] || []; if (ins.length === 1) q.inn = ins[0]; } } else if (k === 'c') q.cap = x; else { q.inn = x; q.cap = null; } d.render(); const b = document.getElementById('sb-' + k + '-' + x); if (b) b.focus(); }
  static subCancel(d) { const t = d.ui.sbq && d.ui.sbq.t; d.ui.sbq = null; d.render(); const b = t && document.getElementById('sb-btn-' + t); if (b && !b.disabled) b.focus(); }
  static subConfirm(d) { const q = d.ui.sbq; d.ui.sbq = null; if (!q || q.out == null || q.inn == null) { d.render(); return; } d.sub(q.t, q.out, q.inn, q.cap); const b = document.getElementById('sb-btn-' + q.t); if (b && !b.disabled) b.focus(); }
  /* timeout dialog */
  static toAsk(d, t) { const m = ScorerView.cur(d); if (!m || (t !== 'a' && t !== 'b')) return; const set = SetPlay.current(m); if (!SetPlay.isOpen(m, set) || d.toLeft(m, set, t) < 1) return; d.ui.toc = { id: m.id, t }; d.render(); const b = document.getElementById('to-c'); if (b) b.focus(); }
  static toCancel(d) { const t = d.ui.toc && d.ui.toc.t; d.ui.toc = null; d.render(); const b = t && document.getElementById('to-btn-' + t); if (b && !b.disabled) b.focus(); }
  static toConfirm(d) { const q = d.ui.toc; d.ui.toc = null; if (!q) { d.render(); return; } d.to(q.t); const b = document.getElementById('to-btn-' + q.t); if (b && !b.disabled) b.focus(); }
  /* player leaving dialog */
  static lvOpen(d, t) { d.ui.lv = d.ui.lv && d.ui.lv.t === t ? null : { t, reason: 'Injury' }; d.render(); }
  static lvWho(d, t, x) { const m = ScorerView.cur(d); if (!m || !d.ui.lv) return; const st = d.state(m, m.cur || 0); if (d.capNeed(m, t, st, x, null).need) { d.ui.lv.out = x; d.render(); return; } d.leave(t, x, d.ui.lv.reason); }
  static lvBack(d) { if (d.ui.lv) { delete d.ui.lv.out; d.render(); } }
  static lvReason(d, r) { if (d.ui.lv) { d.ui.lv.reason = r; d.render(); } }

  /* the step pages of a match (1.65.8, slice 2): d adds {steps, stepsDone, stepHead, crumbs, editLocked, roNote, roLine, teamSigned, sigSvg, tossText, sttOf, hdf, openStep, openSign} */
  static showStep(d, m, k) { const u = d.ui; u.sx = null; u.ts = null; u.rx = null; if (['match', 'roster', 'toss', 'lineup', 'board', 'sheet', 'log'].includes(k)) { d.openStep[k](m.id); return; } u.mv = { id: m.id, step: k }; d.render(); scrollTo(0, 0); }
  static openMatch(d, id) { const m = d.lib.scoreMatches.find(x => x.id === id); if (!m) return; if (m.fin && !m.fin.signed) { d.openSign(id); return; } const dn = d.stepsDone(m), i = dn.findIndex(x => !x); ScorerView.showStep(d, m, d.steps[i < 0 ? d.steps.length - 1 : i][0]); }
  static goStep(d, k) { const u = d.ui, m = u.mv && d.lib.scoreMatches.find(x => x.id === u.mv.id); if (!m) return; if (k === 'log') { ScorerView.showStep(d, m, k); return; } if (k === 'tbtoss') { u.sx = null; u.rx = null; d.openStep.toss(m.id, true); return; } const i = d.steps.findIndex(x => x[0] === k), dn = d.stepsDone(m); if (i < 0 || (k !== 'sheet' && !(i === 0 || dn[i - 1]))) return; ScorerView.showStep(d, m, k); }
  static matchRO(d, m) {return d.stepHead(m,'match')+`<div class="card"><b>${Html.esc(m.rule.name)}</b><div class="mut">${Html.esc(m.date||'')}</div>${d.sttOf(m.tid)?`<div class="mut">Tournament: ${Html.esc(d.sttOf(m.tid).name)}</div>`:''}</div>`+(d.hdf.some(([k])=>m.hd&&m.hd[k])?`<div class="card">${d.hdf.filter(([k])=>m.hd&&m.hd[k]).map(([k,l])=>`<div class="mut">${l}</div><div>${Html.esc(m.hd[k])}</div>`).join('')}</div>`:'')+d.roNote('match details')}
  static rosterRO(d, m) {return d.stepHead(m,'roster')+`<div class="card"><b>${Html.esc(m.a.name)}</b><div class="mut">${d.roLine(m.a)}</div>${d.teamSigned(m,'a')?`<div class="sgbox">${d.sigSvg(m.sig.a)}</div>`:''}</div><div class="card"><b>${Html.esc(m.b.name)}</b><div class="mut">${d.roLine(m.b)}</div>${d.teamSigned(m,'b')?`<div class="sgbox">${d.sigSvg(m.sig.b)}</div>`:''}</div>`+d.roNote('rosters')}
  static tossRO(d, m, tb) {const t=tb?m.toss2:m.toss;return(tb?d.crumbs(m,'tbtoss')+`<h1 style="margin-top:10px">Tie-break toss</h1><div class="mut">${Html.esc(m.a.name)} v ${Html.esc(m.b.name)}</div>`:d.stepHead(m,'toss'))+`<div class="card"><b>Result</b><div style="margin-top:6px">${t&&t.serve?Html.esc(d.tossText(m,t)):'No toss recorded.'}</div></div>`+(tb?'<div class="mut">Read-only: the deciding set has started, so the toss can no longer be changed.</div>':d.roNote('toss'))}
  static lockedM(d, id, k) { const m = d.lib.scoreMatches.find(x => x.id === id); return !!(m && d.editLocked(m, k)); }

  tabs() { return [['matches', 'Matches'], ['tournaments', 'Tournaments'], ['rules', 'Rules'], ['settings', 'Settings']]; }
  settingsGroups() { return ['app', 'org', 'bak']; }
}

/* legacy pieces for Scoresheet (ui), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
/* ===== Scoresheet (A5 landscape, one page) ===== */
function sheetHtml(m){return new Scoresheet(m,{state:i=>scState(m,i),mvp:()=>mvpTxt(m)}).html()}
function openSheet(id){const m=S.sm.find(x=>x.id===id);if(!m)return;S.sx=null;S.ts=null;S.rx=null;S.bp=null;S.mv={id,step:'sheet'};render();scrollTo(0,0)}
function sheetView(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m){S.mv=null;return scorerMatches()}
  return`${crumbs(m,'sheet')}<div class="row sp"><button class="pri" onclick="window.print()">Print / save as PDF</button></div><div class="mut" style="margin:6px 0">A5 landscape, one page. In the print dialog choose Save as PDF, margins none, scale 100%. This is a preview and fills in as the match is recorded.</div><div class="sheetwrap">${sheetHtml(m)}</div>`}
function fitNames(){Scoresheet.fitNames()}
function fitRight(){Scoresheet.fitRight()}
function fitSheet(){Scoresheet.fit()}
window.addEventListener('resize',fitSheet);
window.addEventListener('beforeprint',()=>{fitRight();fitNames()});

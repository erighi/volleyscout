/* legacy pieces for ActionLog (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
function scLog(m,i,o){new ActionLog(m).add(i,o)}
const scLogger=m=>new ActionLog(m,{player:(t,n)=>scPn(m,t,n).replace(/&amp;/g,'&'),finish:r=>scFinTxt(m,r),signer:w=>scSignName(m,w)});
function scLogTxt(m,e){return scLogger(m).text(e)}
function scLogText(m){return scLogger(m).toText()}
function openLog(id){const m=S.sm.find(x=>x.id===id);if(!m)return;S.sx=null;S.ts=null;S.rx=null;S.bp=null;S.lgmsg='';S.mv={id,step:'log'};render();scrollTo(0,0)}
function logView(){const m=S.sm.find(x=>x.id===S.mv.id);if(!m){S.mv=null;return scorerMatches()}const L=new ActionLog(m).all();
  let h=crumbs(m,'log')+`<h1 style="margin-top:10px">Action log</h1><div class="mut">${esc(m.a.name)} v ${esc(m.b.name)}</div><div class="mut" style="margin-top:6px">Every action is recorded here with its time, including points that were undone or removed. This log is separate from the scoresheet and its entries cannot be edited.</div><div class="row" style="margin:10px 0"><button class="pri" onclick="lgCopy()">Copy log</button><button onclick="lgDownload()">Download .txt</button></div>${S.lgmsg?`<div class="mut" role="status">${esc(S.lgmsg)}</div>`:''}`;
  if(!L.length)return h+`<div class="card"><b>No actions yet.</b><div class="mut">Actions are logged from the start of the first set.</div></div>`;
  let cur=-1;L.forEach(e=>{if(e.set!==cur){cur=e.set;h+=`<h2 style="margin:16px 0 4px">Set ${cur+1}</h2>`}h+=`<div class="lg"><span class="lgt">${hms(e.ts)}</span><span>${esc(scLogTxt(m,e))}</span></div>`});return h}
function lgCopy(){const m=S.mv&&S.sm.find(x=>x.id===S.mv.id);if(!m)return;const txt=scLogText(m),done=()=>{S.lgmsg='Log copied to the clipboard.';render()},fail=()=>{S.lgmsg='Copy is not available here. Use Download .txt instead.';render()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,fail);else fail()}
function lgDownload(){const m=S.mv&&S.sm.find(x=>x.id===S.mv.id);if(!m)return;try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([scLogText(m)],{type:'text/plain'}));a.download=new ActionLog(m).fileName();document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){S.lgmsg='Download is not available here. Use Copy log instead.';render()}}

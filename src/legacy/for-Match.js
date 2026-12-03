/* legacy pieces for Match (domain), moved from legacy.js in 1.65.6, text unchanged. They leave one by one; the file is deleted when empty. Load order: see index.html. */
function addMatch(){
  const v=id=>document.getElementById(id).value.trim(),sel=document.getElementById('f-t'),my=(sel&&S.t.find(t=>t.id===sel.value))||myTeam();
  const n=v('f-a');if(!n){alert('Enter the opponent name.');return}
  if(myTeams().some(t=>t.name.toLowerCase()===n.toLowerCase())){alert('The opponent must be a different team.');return}
  const L=nrSel(),fmt=v('f-f'),msg=over({rule:getRule(fmt)},L);
  if(msg){alert(msg+' Untick some players or switch to Local tournament.');return}
  let tid='';{const ts=v('f-tn');if(ts==='__new'){const tn=v('f-tnn');if(!tn){alert('Enter the tournament name.');return}tid=newTn(tn,fmt,[my.id]).id}else tid=ts||''}
  const A=ensureTeam(n);
  const m={id:Date.now().toString(36),home:my.name,away:A.name,hid:my.id,aid:A.id,lu:{h:L.map(p=>({pid:p.id,name:p.name,num:p.num,role:p.role})),a:[]},fmt,rule:copy(getRule(fmt)),event:'',date:v('f-d')||new Date().toISOString().slice(0,10),n:0,done:false,log:[],notes:'',st:{},al:{on:true,role:'Middle blocker',lib:''}};
  if(tid)m.tid=tid;
  S.m.unshift(m);save();S.form=false;S.nf=null;S.ntn=null;Coach.open_(m.id)}
function finish(){const m=get(S.cur);m.done=!m.done;save();render()}
function del(id){if(confirm('Delete this match and its data?')){S.m=S.m.filter(m=>m.id!==id);S.cur=null;save();render()}}
function tally(m){const r={h:{},a:{}};m.log.forEach(e=>{r[e.t][e.type]=(r[e.t][e.type]||0)+1});return r}
function setsWon(m){let h=0,a=0;for(let i=0;i<=m.n;i++){const[x,y]=sc(m,i);if(i<m.n||m.done){if(x>y)h++;else if(y>x)a++}}return[h,a]}
const HDF=[['venue','Venue'],['match','Match'],['no','Match #'],['court','Court'],['ref','Referee Team']];
const HD0=()=>({venue:'',match:'',no:'',court:'',ref:''});
const SX0=()=>({id:null,tid:'',rule:'local',date:todayS(),keep:null,a:{name:''},b:{name:''},hd:HD0()});
function newSM(){S.sx=SX0();S.mv=null;S.ts=null;S.rx=null;render();scrollTo(0,0)}
function editSM(id){const m=S.sm.find(x=>x.id===id);if(!m)return;S.sx={id,tid:m.tid||'',rule:m.fmt,date:m.date,keep:m.rule,a:{name:m.a.name},b:{name:m.b.name},hd:Object.assign(HD0(),m.hd)};S.mv={id,step:'match'};S.ts=null;S.rx=null;render();scrollTo(0,0)}
function syncSx(){const x=S.sx,g=i=>document.getElementById(i);if(!x||!g('sx-d'))return;x.rule=g('sx-r').value;x.date=g('sx-d').value;{const e=g('sx-tn');if(e)x.tid=e.value}x.a.name=g('sx-a-n').value;x.b.name=g('sx-b-n').value;x.hd=Object.assign(HD0(),x.hd);for(const k in x.hd){const e=g('sx-h-'+k);if(e)x.hd[k]=e.value}}
function smTnPick(v){syncSx();const x=S.sx;if(!x)return;x.tid=v;const r=sttRule(sttOf(v));if(r)x.rule=r.id;render()}
function newSMT(id){S.stab='matches';newSM();const r=sttRule(sttOf(id));S.sx.tid=id;if(r)S.sx.rule=r.id;render()}
function sxCancel(){S.sx=null;S.mv=null;S.ts=null;S.rx=null;render();scrollTo(0,0)}
function saveSMatch(){syncSx();const x=S.sx,an=x.a.name.trim(),bn=x.b.name.trim();
  if(!an||!bn){alert('Enter both team names.');return}
  if(an.toLowerCase()===bn.toLowerCase()){alert('The two teams need different names.');return}
  if(x.id&&lockedM(x.id,'match')){alert('The set has started, so the match details can no longer be changed.');return}
  const old=x.id?S.sm.find(m=>m.id===x.id):null,R=x.keep&&old&&old.fmt===x.rule?x.keep:copy(getRule(x.rule));
  const m=Object.assign({},old||{},{id:old?old.id:'s'+Date.now().toString(36),fmt:x.rule,rule:R,date:x.date||todayS(),hd:Object.assign(HD0(),x.hd,{}),a:{name:an,pl:old?old.a.pl:[]},b:{name:bn,pl:old?old.b.pl:[]}});
  if(old){S.sm[S.sm.findIndex(y=>y.id===old.id)]=m}else{m.created=Date.now();S.sm.push(m)}
  for(const k in m.hd)m.hd[k]=String(m.hd[k]||'').trim();if(x.tid&&sttOf(x.tid))m.tid=x.tid;else delete m.tid;saveSM();S.sx=null;openMatch(m.id)}
function delSMatch(id){const m=S.sm.find(x=>x.id===id);if(m&&confirm(boardStarted(m)?'Delete '+m.a.name+' v '+m.b.name+'? Scoring has started and all of it will be lost.':'Delete '+m.a.name+' v '+m.b.name+'?')){S.sm=S.sm.filter(x=>x.id!==id);saveSM();render()}}
function smForm(){const x=S.sx;{const m0=x.id&&S.sm.find(q=>q.id===x.id);if(m0&&editLocked(m0,'match'))return matchRO(m0)}
  const rules=allRules(),has=rules.some(r=>r.id===x.rule);
  const opts=rules.map(r=>`<option value="${esc(r.id)}"${r.id===x.rule?' selected':''}>${esc(r.name)}</option>`).join('')+(has?'':`<option value="${esc(x.rule)}" selected>${esc((x.keep||{}).name||'Saved rules')} (saved copy)</option>`);
  return`${crumbs(x.id&&S.sm.find(q=>q.id===x.id),'match')}<h1 style="margin-top:10px">${x.id?'Match':'New match'}</h1>
  <div class="card">${S.stt.length||x.tid?`<label for="sx-tn">Tournament (optional)</label><select id="sx-tn" onchange="smTnPick(this.value)"><option value="">No tournament</option>${S.stt.map(t=>`<option value="${esc(t.id)}"${t.id===x.tid?' selected':''}>${esc(t.name)}</option>`).join('')}</select>`:''}<label for="sx-r">Rules</label><select id="sx-r">${opts}</select><label for="sx-d">Date</label><input id="sx-d" type="date" value="${esc(x.date)}"><div class="mut" style="margin-top:6px">Rule sets are created on the Rules tab. The match keeps its own copy of the rules.</div></div>
  <div class="card"><label for="sx-a-n">Team A name</label><input id="sx-a-n" autocomplete="off" value="${esc(x.a.name)}" placeholder="Team name"><label for="sx-b-n">Team B name</label><input id="sx-b-n" autocomplete="off" value="${esc(x.b.name)}" placeholder="Team name"></div>
  <div class="card"><b>Sheet header</b><div class="mut" style="margin-bottom:4px">Printed in the top table of the scoresheet. All optional.</div>${HDF.map(([k,l])=>`<label for="sx-h-${k}">${l}</label><input id="sx-h-${k}" autocomplete="off" value="${esc((x.hd||{})[k]||'')}">`).join('')}</div>
  <div class="mut">The rosters are entered in the next step, when the teams hand them in.</div>
  <div style="margin-top:14px"><button class="pri" onclick="saveSMatch()">Save match</button></div>`}
const scM=m=>new Match(m,i=>scState(m,i).pts);
const scSetsWon=(m,t)=>scM(m).setsWon(t);
function scMatchWinner(m){return scM(m).winner()}
/* ===== Remarks: incidents and complaints, with the score at the moment they are requested ===== */
/* ===== End of the match: reason, points per set, then the signatures ===== */
const FINREQ=Match.signaturesRequired();
const mvpNeeded=m=>scM(m).mvpNeeded();
const mvpDone=m=>scM(m).mvpDone();
const mvpTxt=m=>m.mvp&&m.fin?['a','b'].map(t=>{const v=m.mvp[t],o=t==='a'?'b':'a';return v!=null&&v!=='-'?'MVP nominated by '+esc(m[t].name)+': '+scPn(m,o,v)+' ('+esc(m[o].name)+')':null}).filter(Boolean).join('; '):'';
function scFinTxt(m,r){return scM(m).finishText(r)}
function scFinWinner(m,r){return scM(m).finishWinner(r)}
function scFinSets(m){return scM(m).finishSets()}

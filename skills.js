/* Skills in motion (interactive map) and The hybrid worker (one still diagram). */
const $=i=>document.getElementById(i), idx=a=>a.map((_,i)=>i);
const SK_KEY='tnf-skills-v1', fresh=()=>JSON.parse(JSON.stringify(SKILL_EDITS||LINKS));
let K=fresh(), sel={k:'s',i:10}, editing=false, past=[];
try{const v=JSON.parse(localStorage.getItem(SK_KEY));if(v?.toTrend?.length===15&&v.pairs&&v.status)K=v}catch(e){}
const keep=()=>{try{localStorage.setItem(SK_KEY,JSON.stringify(K))}catch(e){}};
const mark=()=>{past.push(JSON.stringify(K));if(past.length>60)past.shift()};
const sn=i=>P(SKILLS[i].n), STAT=()=>[T('Not set yet','טרם הוגדר'),T('Current capability','יכולת קיימת'),T('Capability to develop','יכולת לפיתוח')];

function links(){const r={s:[],d:[],t:[]},{k,i}=sel;
 if(k==='s'){r.s=K.pairs.filter(p=>p.includes(i)).map(p=>p[0]===i?p[1]:p[0]);r.d=K.toDomain[i];r.t=K.toTrend[i]}
 if(k==='d'){r.s=idx(SKILLS).filter(s=>K.toDomain[s].includes(i));r.t=idx(TRENDS).filter(t=>TRENDS[t].d.includes(i))}
 if(k==='t'){r.s=idx(SKILLS).filter(s=>K.toTrend[s].includes(i));r.d=TRENDS[i].d}
 if(k==='c')r.s=TASKS[i].s;
 return r}

function buildSkills(){
 $('skills').innerHTML=`<header><h2>SKILLS IN MOTION</h2><p>${T('Fifteen capabilities identified by the department. None works alone: select a skill, a domain or a trend to see what it pulls into play.','חמישה עשר כישורים שהמדור זיהה. אף אחד מהם לא עובד לבד: בחרו כישור, תחום או מגמה כדי לראות מה הם מפעילים.')}</p></header>
 <div id="tools"><div class="opts" id="tasks"><b>${T('Follow a task:','עקבו אחרי משימה:')}</b>${TASKS.map((t,i)=>`<button class="btn" data-k="c" data-i="${i}">${P(t.n)}</button>`).join('')}</div><button class="btn" id="edit"></button></div>
 <div class="layout"><div><div id="map"><svg id="lines" aria-hidden="true"></svg><p class="cap">${T('Seven professional domains','שבעת התחומים המקצועיים')}</p>
 <div class="rail" id="rd">${DOMAINS.map((d,i)=>`<button data-k="d" data-i="${i}">${T(d.n,d.he)}</button>`).join('')}</div>
 <div id="stageS"><svg id="shapes" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true"></svg><div class="zone" id="zh">${T('Human capabilities','יכולות אנושיות')}</div><div class="zone" id="zt">${T('AI and technology','AI וטכנולוגיה')}</div><div class="zone" id="zb">${T('Combining both','השילוב ביניהן')}</div>
 ${SKILLS.map((s,i)=>`<button class="node${s.extra?' extra':''}" data-k="s" data-i="${i}" style="--z:var(--${s.x<34?'human':s.x>66?'tech':'both'});--x:${s.x}%;--y:${s.y}%;--mx:${s.mx}%;--my:${s.my}%">${sn(i)}</button>`).join('')}</div>
 <p class="cap">${T('The 22 trends','22 המגמות')}</p><div class="rail" id="rt">${TRENDS.map((t,i)=>`<button data-k="t" data-i="${i}" dir="ltr">${t.n}</button>`).join('')}</div></div>
 <div id="keys"><span>${T('Dashed outline: the five additional capabilities.','מסגרת מקווקוות: חמשת הכישורים הנוספים.')}</span><span>${T('Placement and skill links are proposed professional connections, open to editing.','המיקום והקשרים לכישורים הם הצעות מקצועיות, פתוחות לעריכה.')}</span></div>
 <button class="btn" id="jump"></button></div><aside id="panel" aria-live="polite"></aside></div>
 <div id="ed" hidden><b id="hint"></b><div class="opts"><button class="btn" id="undo">${T('Undo','ביטול פעולה')}</button><button class="btn" id="copyK">${T('Copy my version','העתקת הגרסה שלי')}</button><button class="btn" id="resetK">${T('Restore original','שחזור המקור')}</button><span id="msgK" role="status"></span></div><p class="fine">${T('Edits stay in this browser until the copied version is placed in the page.','העריכות נשמרות בדפדפן הזה בלבד, עד שמטמיעים באתר את הגרסה שהועתקה.')}</p></div>`;
 $('edit').onclick=()=>{editing=!editing;if(editing&&sel.k!=='s')sel={k:'s',i:links().s[0]??10};drawSkills()};
 $('undo').onclick=()=>{if(past.length){K=JSON.parse(past.pop());keep();drawSkills()}};
 $('resetK').onclick=()=>{mark();K=fresh();keep();drawSkills()};
 $('copyK').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(K));$('msgK').textContent=T('Copied.','הועתק.')}catch(e){$('msgK').textContent=T('The browser blocked copying.','הדפדפן חסם את ההעתקה.')}};
 $('jump').onclick=()=>$('panel').scrollIntoView({block:'start'});
 drawSkills();const ro=new ResizeObserver(wires);ro.observe($('map'));document.fonts?.ready.then(wires);buildHybrid()}

$('skills').addEventListener('click',e=>{const b=e.target.closest('[data-k]'),st=e.target.closest('[data-s]');
 if(st){mark();K.status[sel.i]=+st.dataset.s;keep();return drawSkills()}
 if(!b)return;const k=b.dataset.k,i=+b.dataset.i;
 if(editing&&b.closest('#map')){if(k==='s'&&i===sel.i)return;mark();
  if(k==='s'){const n=K.pairs.findIndex(p=>p.includes(i)&&p.includes(sel.i));n<0?K.pairs.push([sel.i,i]):K.pairs.splice(n,1)}
  else{const a=K[k==='d'?'toDomain':'toTrend'][sel.i],n=a.indexOf(i);n<0?a.push(i):a.splice(n,1)}keep()}
 else{if(editing&&k!=='s')editing=false;sel={k,i}}
 const inP=b.closest('#panel');drawSkills();if(inP){$('panel').tabIndex=-1;$('panel').focus({preventScroll:true})}});

function chipsK(k,a){return a.length?`<div class="pchips">${a.map(i=>`<button data-k="${k}" data-i="${i}">${k==='s'?sn(i):k==='d'?T(DOMAINS[i].n,DOMAINS[i].he):TRENDS[i].n}</button>`).join('')}</div>`:`<p class="fine">${T('None yet.','אין עדיין.')}</p>`}
function drawSkills(){const L=links(),{k,i}=sel;
 document.querySelectorAll('#map [data-k],#tasks [data-k]').forEach(b=>{const bk=b.dataset.k,bi=+b.dataset.i,me=bk===k&&bi===i;b.setAttribute('aria-pressed',me);if(bk==='c')return;const on=L[bk].includes(bi);b.classList.toggle('sel',me);b.classList.toggle('link',on);b.classList.toggle('dim',!me&&!on)});
 $('map').classList.toggle('editing',editing);$('edit').setAttribute('aria-pressed',editing);$('edit').textContent=editing?T('Finish editing','סיום עריכה'):T('Edit connections','עריכת קשרים');$('ed').hidden=!editing;$('undo').disabled=!past.length;$('msgK').textContent='';
 let h,name;
 if(k==='s'){const s=SKILLS[i];name=sn(i);$('hint').textContent=T(`Editing ${name}: click anything on the map to connect or disconnect it.`,`עורכים את ${name}: לחצו על כל דבר במפה כדי לחבר או לנתק.`);
  h=`<h3>${name}</h3><p class="kind">${s.extra?T('Additional capability','כישור נוסף'):T('Core capability','כישור ליבה')}</p><p>${P(s.d)}</p><h4>${T('In professional work','בעבודה המקצועית')}</h4><p>${P(s.e)}</p><h4>${T('Works best together with','עובד טוב יותר יחד עם')}</h4>${chipsK('s',L.s)}<h4>${T('Proposed domains','תחומים מוצעים')}</h4>${chipsK('d',L.d)}<h4>${T('Proposed trends','מגמות מוצעות')}</h4>${chipsK('t',L.t)}<h4>${T('In our department','במדור שלנו')}</h4>${editing?`<div class="opts">${STAT().map((x,n)=>`<button class="btn" data-s="${n}" aria-pressed="${K.status[i]===n}">${x}</button>`).join('')}</div><h4>${T('Edit another skill','לערוך כישור אחר')}</h4>${chipsK('s',idx(SKILLS).filter(n=>n!==i))}`:`<p>${STAT()[K.status[i]]}</p>`}`}
 else if(k==='c'){const c=TASKS[i];name=P(c.n);h=`<h3>${name}</h3><p class="kind">${T('Example task, four skills in sequence','משימה לדוגמה, ארבעה כישורים ברצף')}</p><p>${T('No single skill finishes this job.','אף כישור לא מסיים את המשימה הזאת לבד.')}</p><ol>${c.s.map((s,n)=>`<li><b>${sn(s)}.</b> ${P(c.w[n])}</li>`).join('')}</ol>`}
 else{const D=k==='d';name=D?T(DOMAINS[i].n,DOMAINS[i].he):TRENDS[i].n;h=`<h3>${name}</h3><p class="kind">${D?T('Professional domain','תחום מקצועי'):T('Trend','מגמה')}</p><p>${D?P(DOMAINS[i].i):P(TRENDS[i].t)}</p><h4>${T('Proposed skills','כישורים מוצעים')}</h4>${chipsK('s',L.s)}<h4>${D?T('Trends in this domain','המגמות בתחום'):T('Appears in','מופיעה ב')}</h4>${D?chipsK('t',L.t):chipsK('d',L.d)}<p style="margin-top:16px"><a href="#${D?DOMAINS[i].id:TRENDS[i].id}" style="color:inherit;font-weight:750">${D?T('Go to this domain','לתחום'):T('Experience this trend','להתנסות במגמה')}</a></p>`}
 $('panel').innerHTML=h;$('jump').textContent=T('Read about ','לקרוא על ')+name;wires()}

function wires(){const m=$('map');if(!m)return;const box=m.getBoundingClientRect(),wide=innerWidth>820,L=links(),{k,i}=sel;
 $('shapes').innerHTML=(wide?[[34,50,33,48],[66,50,33,48]]:[[50,33,49,32],[50,67,49,32]]).map((e,n,a)=>{const g=v=>`cx="${v[0]}" cy="${v[1]}" rx="${v[2]}" ry="${v[3]}"`;return `<ellipse ${g(e)} fill="var(--${n?'tech':'human'})"/>`+(n?`<clipPath id="lens"><ellipse ${g(e)}/></clipPath><ellipse ${g(a[0])} fill="var(--both)" clip-path="url(#lens)"/>`:'')}).join('');
 const at=(a,n)=>{const b=m.querySelector(`[data-k="${a}"][data-i="${n}"]`).getBoundingClientRect(),y=b.top-box.top;return{x:b.left-box.left+b.width/2,y:a==='d'?y+b.height:a==='t'?y:y+b.height/2}};
 const cv=(a,b,v)=>v?`M${a.x} ${a.y}C${a.x} ${(a.y+b.y)/2} ${b.x} ${(a.y+b.y)/2} ${b.x} ${b.y}`:`M${a.x} ${a.y}Q${(a.x+b.x)/2+(b.y-a.y)*.14} ${(a.y+b.y)/2-(b.x-a.x)*.14} ${b.x} ${b.y}`;
 let f='',o='';const on=(a,b,v)=>o+=`<path class="on" d="${cv(a,b,v)}"/>`;
 for(const [a,b] of K.pairs)k==='s'&&(a===i||b===i)?on(at('s',a),at('s',b)):f+=`<path d="${cv(at('s',a),at('s',b))}"/>`;
 if(k==='c')TASKS[i].s.forEach((s,n,a)=>n&&on(at('s',a[n-1]),at('s',s)));
 if(wide&&k==='s')for(const r of ['d','t'])for(const j of L[r])on(at('s',i),at(r,j),1);
 if(wide&&(k==='d'||k==='t'))for(const j of L.s)on(at('s',j),at(k,i),1);
 $('lines').innerHTML=f+o}

/* 15 capabilities around HUMAN + AI: two strands, fifteen openings, one knot. */
function buildHybrid(){
 const O=[10,2,0,1,9,12,14,3,13,6,5,11,8,7,4],R=262,A=36,cx=600,cy=440;
 const pt=t=>{const r=R+A*Math.cos(7.5*t);return (cx+r*Math.sin(t)).toFixed(1)+' '+(cy-r*Math.cos(t)).toFixed(1)};
 const arc=(a,b)=>{let d='';for(let n=0,N=Math.ceil((b-a)*50);n<=N;n++)d+=(n?'L':'M')+pt(a+(b-a)*n/N);return d},TAU=Math.PI*2;
 const st=(d,c)=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="27"/><path d="${d}" fill="none" stroke="${c}" stroke-width="19"/>`;
 let over='';for(let m=0;m<15;m+=2){const t=(2*m+1)*Math.PI/15+TAU;over+=st(arc(t-.11,t+.11),'var(--aqua)')}
 const eyes=O.map((_,n)=>{const t=n*TAU/15;return `<circle cx="${cx+R*Math.sin(t)}" cy="${cy-R*Math.cos(t)}" r="9" fill="#fff"/><path d="M${cx+150*Math.sin(t)} ${cy-150*Math.cos(t)}L${cx+(R-A-16)*Math.sin(t)} ${cy-(R-A-16)*Math.cos(t)}" stroke="#fff" stroke-width="1.5" opacity=".5"/>`}).join('');
 const art=vb=>`<svg viewBox="${vb}" aria-hidden="true">${st(arc(TAU,2*TAU),'var(--aqua)')}${st(arc(0,TAU),'var(--sand)')}${over}${eyes}<path d="M600 300a140 140 0 0 0 0 280Z" fill="var(--sand)"/><path d="M600 300a140 140 0 0 1 0 280Z" fill="var(--aqua)"/></svg>`;
 const small=innerWidth<=760,lab=O.map((s,n)=>{const t=n*TAU/15,x=Math.sin(t),y=Math.cos(t),r=R+A+26;return `<b style="left:${(cx+r*x)/12}%;top:${(cy-r*y)/8.8}%;transform:translate(${-50+50*Math.max(-1,Math.min(1,x*1.7))}%,${-50-50*y}%);text-align:${Math.abs(x)<.45?'center':x>0?'left':'right'}">${sn(s)}</b>`});
 const mid='<strong>HUMAN<br>+ AI</strong>';if(small){lab.forEach((l,n)=>lab[n]=`<b>${sn(O[n])}</b>`);lab.splice(8,0,`<div class="mid">${art('270 110 660 660')}${mid}</div>`)}
 $('hybrid').innerHTML=`<h2 dir="ltr">THE HYBRID WORKER <span>— 2027</span></h2><div id="wheel">${small?'':art('0 0 1200 880')+mid}${lab.join('')}</div><p class="end">${T('The advantage lies neither in humans nor in technology alone — but in the ability to combine them.','היתרון אינו טמון באדם לבדו או בטכנולוגיה לבדה — אלא ביכולת לשלב ביניהם.')}</p>`;
 buildHybrid.small=small}
addEventListener('resize',()=>{if((innerWidth<=760)!==buildHybrid.small)buildHybrid()});

/* Page assembly: opening, domain frames, chapters, screening room, what's next, language. */
{
const ART=[
 `<circle cx="150" cy="60" r="26"/><circle cx="70" cy="150" r="26"/><circle cx="230" cy="150" r="26" fill="currentColor"/><circle cx="110" cy="240" r="26" fill="currentColor"/><circle cx="195" cy="240" r="26"/><path d="M138 83L84 128M163 83L217 128M96 150H204M80 174L101 216M220 174L203 216M136 240H169"/>`,
 `<path d="M150 290V210C150 150 60 170 60 90V20M150 210C150 150 240 170 240 90V20M60 110C60 70 120 80 120 20M240 110C240 70 180 80 180 20"/><circle cx="150" cy="210" r="13" fill="currentColor"/><circle cx="180" cy="20" r="13" fill="currentColor"/>`,
 `<path d="M150 40C250 30 290 120 260 200S130 290 70 230S40 50 150 40Z"/><path d="M155 75C225 65 255 130 232 185S135 250 97 208S80 85 155 75Z"/><path d="M160 108C205 100 225 138 208 172S140 210 122 182S115 115 160 108Z"/><path d="M20 280C90 250 100 190 165 150" stroke-dasharray="4 12" stroke-width="6"/><circle cx="165" cy="150" r="13" fill="currentColor"/>`,
 `${[0,1,2,3,4,5,6].map(y=>[0,1,2,3,4,5,6].map(x=>`<rect x="${20+x*38}" y="${20+y*38}" width="30" height="30" ${'0110100 1011001 0111110 1101011 0011100 1010110 0101001'.split(' ')[y][x]==='1'?'fill="currentColor"':''}/>`).join('')).join('')}`,
 `<text x="150" y="215" text-anchor="middle" font-size="250" font-weight="900" fill="currentColor" stroke="none">א</text><text x="172" y="262" text-anchor="middle" font-size="250" font-weight="900" stroke-width="3">A</text>`,
 `<rect x="24" y="62" width="252" height="142"/><rect x="110" y="30" width="80" height="206" stroke-width="7"/><path d="M130 105L176 133L130 161Z" fill="currentColor"/>${Array.from({length:24},(_,i)=>`<path d="M${30+i*10.4} ${270-Math.abs(Math.sin(i*1.3))*22}V${270+Math.abs(Math.sin(i*1.3))*22}" stroke-width="5"/>`).join('')}`,
 `<rect x="22" y="40" width="200" height="150"/><path d="M22 72H222"/><rect x="80" y="105" width="200" height="150" fill="var(--b)"/><path d="M80 137H280M130 175L108 195L130 215M230 175L252 195L230 215M192 168L168 222"/><path d="M215 220L215 285L232 268L246 294L258 288L245 262L268 260Z" fill="currentColor"/>`];
const art=i=>`<svg class="art" viewBox="0 0 300 300" aria-hidden="true">${ART[i]}</svg>`;
const LAY={'skills-based':'','evidence-based':'flip','beyond-linear':'tall','simulation-first':'wide','rapid-prototyping':'flip','imperfect-design':'','matte-textures':'flip','grain-noise':'tall','expressive-type':'flip','kinetic-type':'wide','micro-interactions':'','dark-mode':'flip'};
const dn=i=>T(DOMAINS[i].n,DOMAINS[i].he);
const text=(t,i)=>{const s=idx(SKILLS).filter(n=>K.toTrend[n].includes(i));return `<div><h3 dir="ltr" style="text-align:start">${t.n}</h3><p class="tag">${P(t.t)}</p><span class="stt">${P(STATUS[t.s])}</span><p>${P(t.w)}</p></div><div><h4>${T('Why it matters','למה זה חשוב')}</h4><p>${P(t.y)}</p></div><div><h4>${T('A possible use in our department','שימוש אפשרי במדור')}</h4><p>${P(t.a)}</p></div><div><h4>${T('Proposed skills','כישורים מוצעים')}</h4><div class="chips">${s.map(n=>`<button data-skill="${n}">${P(SKILLS[n].n)}</button>`).join('')}</div></div>`};
let clip=null;

function chapters(){
 $('chapters').innerHTML=DOMAINS.map((d,i)=>{const own=idx(TRENDS).filter(t=>TRENDS[t].d[0]===i),also=idx(TRENDS).filter(t=>TRENDS[t].d.slice(1).includes(i));
  const body=i===5?`<div class="room">${own.map(t=>`<i id="${TRENDS[t].id}" style="display:contents"></i>`).join('')}<div class="clips">${own.map(t=>`<button data-clip="${t}" dir="ltr">${TRENDS[t].n}</button>`).join('')}</div><div><div class="scr"></div><div class="ctl"></div></div><div class="tx" aria-live="polite"></div></div><p class="fine" style="margin-top:18px">${T('All footage is drawn live in code as an original demonstration.','כל הצילומים מצוירים בקוד בזמן אמת, כהדגמה מקורית.')}</p>`
   :own.map(t=>`<article class="tr ${LAY[TRENDS[t].id]||''}" id="${TRENDS[t].id}"><div class="stage" data-demo="${TRENDS[t].id}"></div><div class="tx">${text(TRENDS[t],t)}</div></article>`).join('');
  return `<section class="band c-${d.c}" id="${d.id}"><div class="dh"><div><p class="n">0${i+1}</p><h2 ${lang==='he'?'dir="ltr" style="text-align:right"':''}>${d.n}${lang==='he'?`<small dir="rtl">${d.he}</small>`:''}</h2></div><div>${art(i)}<p>${P(d.i)}</p></div></div>${body}${also.length?`<p class="also">${T('Also part of this domain:','גם חלק מהתחום הזה:')}${also.map(t=>`<a href="#${TRENDS[t].id}">${TRENDS[t].n}</a>`).join('')}</p>`:''}</section>`}).join('');
 document.querySelectorAll('[data-demo]').forEach(e=>DEMO[e.dataset.demo](e));
 document.querySelectorAll('[data-clip]').forEach(b=>b.onclick=()=>play(+b.dataset.clip));play(clip??14)}

function play(t){clip=t;const r=document.querySelector('.room'),old=r.querySelector('.scr'),s=document.createElement('div');s.className='scr';old.replaceWith(s);
 r.querySelectorAll('[data-clip]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.clip===t));r.querySelector('.tx').innerHTML=text(TRENDS[t],t);const c=r.querySelector('.ctl');c.innerHTML='';DEMO[TRENDS[t].id](s,c)}

function frames(){const el=$('domains');el.innerHTML=shot('0 100 1600 700')+DOMAINS.map((d,i)=>`<a href="#${d.id}" class="c-${d.c}${i?'':' big'}">${art(i)}<b>0${i+1}</b><strong>${dn(i)}</strong><em>${P(d.i)}</em></a>`).join('');
 const as=[...el.querySelectorAll('a')],big=a=>as.forEach(x=>x.classList.toggle('big',x===a));as.forEach(a=>{a.onpointerenter=e=>e.pointerType==='mouse'&&big(a);a.onfocus=()=>big(a)})}

/* What's next: nothing is placed until a person places it */
const NK='tnf-next-v1';let put={},pick=null;try{const v=JSON.parse(localStorage.getItem(NK));if(v&&typeof v==='object')put=v}catch(e){}
const C=[['ADOPT','c-aqua',['Trends and capabilities to adopt.','מגמות ויכולות לאימוץ.']],['EXPERIMENT','c-sand',['Ideas to test and explore.','רעיונות לניסוי ולחקירה.']],['WATCH','c-deep',['Developments to monitor.','התפתחויות למעקב.']]];
function next(msg=''){const b=t=>`<button class="t" data-t="${t.id}" aria-pressed="${pick===t.id}" dir="ltr">${t.n}</button>`,left=TRENDS.filter(t=>!(put[t.id]>=0));
 $('next').innerHTML=`<h2 dir="ltr" ${lang==='he'?'style="text-align:right"':''}>WHAT’S NEXT?</h2><p>${T('Nothing here is decided for you. Pick a trend, then choose where it belongs.','שום דבר כאן לא הוחלט מראש. בחרו מגמה, ואז החליטו לאן היא שייכת.')}</p><div class="pool">${left.map(b).join('')||T('Every trend has a place.','לכל מגמה יש מקום.')}</div><div class="cols">${C.map((c,i)=>`<div class="col ${c[1]}"><h3>${c[0]}</h3><p>${P(c[2])}</p>${TRENDS.filter(t=>put[t.id]===i).map(b).join('')}<button class="btn" data-c="${i}" ${pick?'':'disabled'}>${T('Place here','להניח כאן')}</button></div>`).join('')}</div><div class="opts"><button class="btn" data-c="-1" ${pick&&put[pick]>=0?'':'disabled'}>${T('Return to the list','החזרה לרשימה')}</button><button class="btn" id="copyN">${T('Copy our choices','העתקת הבחירות')}</button><span role="status">${msg}</span></div><p class="fine" style="margin-top:10px">${T('Choices are saved in this browser only.','הבחירות נשמרות בדפדפן הזה בלבד.')}</p>`}
$('next').addEventListener('click',async e=>{const t=e.target.closest('[data-t]'),c=e.target.closest('[data-c]');let m='';
 if(t)pick=pick===t.dataset.t?null:t.dataset.t;else if(c){if(+c.dataset.c<0)delete put[pick];else put[pick]=+c.dataset.c;pick=null;try{localStorage.setItem(NK,JSON.stringify(put))}catch(x){}}
 else if(e.target.id==='copyN'){try{await navigator.clipboard.writeText(C.map((c,i)=>c[0]+': '+(TRENDS.filter(t=>put[t.id]===i).map(t=>t.n).join(', ')||'-')).join('\n'));m=T('Copied.','הועתק.')}catch(x){m=T('The browser blocked copying.','הדפדפן חסם את ההעתקה.')}}else return;
 next(m);if(t)$('next').querySelector(`[data-t="${t.dataset.t}"]`)?.focus({preventScroll:true})});

document.addEventListener('click',e=>{const b=e.target.closest('[data-skill]');if(!b)return;editing=false;sel={k:'s',i:+b.dataset.skill};drawSkills();$('skills').scrollIntoView()});

function render(){const he=lang==='he';document.documentElement.lang=lang;document.documentElement.dir=he?'rtl':'ltr';$('lang').textContent=he?'English':'עברית';
 document.querySelectorAll('[data-he]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=he?e.dataset.he:e.dataset.en});
 document.querySelector('#nav nav').innerHTML=DOMAINS.map((d,i)=>`<a href="#${d.id}">${dn(i)}</a>`).join('')+`<a href="#skills">${T('Skills in motion','כישורים בתנועה')}</a><a href="#hybrid">${T('Hybrid worker','העובד ההיברידי')}</a><a href="#next">${T('What’s next?','מה הלאה?')}</a>`;
 frames();chapters();buildSkills();next();
 document.querySelector('footer').innerHTML=`<div><img src="logo.png" alt="מדור טי״ל"></div><div><p style="font-size:22px;font-weight:900;font-stretch:120%" dir="ltr">THE NEXT FRAME | 2027</p><p>${T('A digital trend experience by the department.','חוויית מגמות דיגיטלית של המדור.')}</p></div><details><summary>${T('Sources and references','מקורות והפניות')}</summary><ul>${SOURCES.map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join('')}</ul><p>${T('Trend descriptions and their classification (established, emerging, hypothesis) are editorial proposals and contain no statistics. Add research references here as they are approved. Screen colours approximate the Pantone shade.','תיאורי המגמות וסיווגן (מבוססת, מתפתחת, השערה) הם הצעה מערכתית ואינם כוללים נתונים סטטיסטיים. יש להוסיף כאן הפניות מחקריות לאחר אישורן. צבעי המסך הם קירוב לגוון של Pantone.')}</p></details>`;
 const nav=[...document.querySelectorAll('#nav nav a')];spy?.disconnect();spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -54% 0px'});nav.forEach(a=>spy.observe(document.querySelector(a.hash)))}
let spy=null;
$('lang').onclick=()=>{const near=[...document.querySelectorAll('header,#domains,.tr,main section')].filter(e=>e.id&&e.getBoundingClientRect().top<innerHeight*.5).at(-1)?.id;lang=lang==='he'?'en':'he';try{localStorage.setItem('tnf-lang',lang)}catch(e){}render();if(near&&near!=='open')$(near)?.scrollIntoView({behavior:'instant'})};
// Links to clips inside the screening room
const toClip=()=>{const t=TRENDS.findIndex(t=>'#'+t.id===location.hash&&t.d[0]===5);if(t>-1){play(t);$('video-audio').querySelector('.room').scrollIntoView()}};
addEventListener('hashchange',toClip);

/* Opening: the frame follows the pointer, or drifts by itself */
{const o=$('open');let x=.36,y=.17,tx=x,ty=y,held=0;
 const w=()=>parseFloat(getComputedStyle(o).getPropertyValue('--w'))/100,h=()=>parseFloat(getComputedStyle(o).getPropertyValue('--h'))/100;
 o.addEventListener('pointermove',e=>{const b=o.getBoundingClientRect(),W=w(),H=h();tx=Math.max(.01,Math.min(.99-W,(e.clientX-b.left)/b.width-W/2));ty=Math.max(.02,Math.min(.98-H,(e.clientY-b.top)/b.height-H/2));held=performance.now();if(RM){x=tx;y=ty;put()}});
 const put=()=>{o.style.setProperty('--l',x*100+'%');o.style.setProperty('--t',y*100+'%')};
 if(!RM)loop(o,t=>{const small=innerWidth<=760;if(!held||performance.now()-held>3500){tx=small?.14+Math.sin(t*.5)*.12:.25+Math.sin(t*.42)*.22;ty=small?.16+Math.cos(t*.37)*.1:.2+Math.cos(t*.33)*.14}x+=(tx-x)*.07;y+=(ty-y)*.07;put()})}

try{if(localStorage.getItem('tnf-lang')==='en')lang='en'}catch(e){}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({sel,clip}));
const start=d=>{if(d?.sel)sel=d.sel;if(d?.clip)clip=d.clip;render();if(location.hash.length>1){document.querySelector(CSS.escape?'#'+CSS.escape(location.hash.slice(1)):null)?.scrollIntoView();toClip()}};
hot?.ready?hot.ready(start):start(hot?.data);
}

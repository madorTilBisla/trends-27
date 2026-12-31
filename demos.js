/* One live demonstration per trend. DEMO[id](el) fills el. All pictures are drawn in code. */
let lang='he'; // default language
const T=(en,he)=>lang==='he'?he:en, P=p=>p[lang==='he'?1:0];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const q=(e,s)=>e.querySelector(s), qa=(e,s)=>[...e.querySelectorAll(s)];
// Runs cb(seconds) only while el is on screen and still in the page.
function loop(el,cb,always){let on=false,t0=performance.now();cb(0);if(RM&&!always)return;
 const io=new IntersectionObserver(es=>{const v=es.at(-1).isIntersecting;if(v&&!on){on=true;requestAnimationFrame(step)}on=v});io.observe(el);
 const step=n=>{if(!el.isConnected){io.disconnect();on=false;return}if(!on)return;cb((n-t0)/1000);requestAnimationFrame(step)}}
const opts=(items,sel=0)=>`<div class="opts">${items.map((t,i)=>`<button class="btn" data-o="${i}" aria-pressed="${i===sel}">${t}</button>`).join('')}</div>`;
function onOpt(el,fn){const b=qa(el,'[data-o]');b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(+x.dataset.o)})}
const range=(id,label,v,a,b)=>`<label class="rng" for="${id}"><span>${a}</span><input type="range" id="${id}" min="0" max="100" value="${v}" aria-label="${label}"><span>${b}</span></label>`;
// The aerial shoreline used as "footage". vb = camera window inside a 1600 x 900 world.
const shot=(vb='0 0 1600 900',cls='')=>`<svg class="shot ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#scene" width="1600" height="900"/></svg>`;
const cam=(svg,x,y,w,h)=>svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);
let AC;const tone=(f,t=.12,type='sine',g=.12,at=0)=>{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),v=AC.createGain(),s=AC.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,s);if(type==='sine'&&f<130)o.frequency.exponentialRampToValueAtTime(42,s+t);v.gain.setValueAtTime(g,s);v.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(v).connect(AC.destination);o.start(s);o.stop(s+t)};

const DEMO={
'skills-based'(el){
 const sk=[T('Film','צילום'),T('Write','כתיבה'),T('Design','עיצוב'),T('Code','פיתוח')],who=[0,1,2,3,0,2,1,3,2,0,3,1];
 const need=[null,[0,0,1,2],[3,3,2,1],[1,2,2,3]];
 el.innerHTML=opts([T('By department','לפי מחלקה'),T('Training film','סרט הדרכה'),T('Simulator','סימולטור'),T('E-learning course','לומדה')])+`<div class="people"><i class="ring"></i>${who.map(w=>`<b class="k${w}">${sk[w]}</b>`).join('')}<p aria-live="polite"></p></div>`;
 const b=qa(el,'.people b'),p=q(el,'.people p'),ring=q(el,'.ring');
 const go=o=>{ring.style.opacity=o?1:0;const left=o?[...need[o]]:[];let inn=0,out=0;
  b.forEach((e,i)=>{let x,y;if(!o){x=20+(i%3)*30;y=14+Math.floor(i/3)*20}else{const n=left.indexOf(who[i]);if(n>-1){left.splice(n,1);const a=inn++*Math.PI/2+.8;x=50+Math.cos(a)*15;y=44+Math.sin(a)*19;e.className='k'+who[i]+' in'}else{const s=out++;x=s%2?90:10;y=10+Math.floor(s/2)*22;e.className='k'+who[i]+' off'}}
   if(!o)e.className='k'+who[i];e.style.left=x+'%';e.style.top=y+'%'});
  p.textContent=o?T('Four people, picked for what the task needs.','ארבעה אנשים, שנבחרו לפי מה שהמשימה צריכה.'):T('Four fixed teams, one place each. Now choose a task.','ארבעה צוותים קבועים, מקום אחד לכל אדם. עכשיו בחרו משימה.')};
 onOpt(el,go);go(0)},

'evidence-based'(el){
 const c=[[T('“I enjoyed it”','"נהניתי"'),1],[T('Everyone finished','כולם סיימו'),1],[T('They explain it back unaided','מסבירים את זה בחזרה בלי עזרה'),3],[T('They still do it right a month later','עדיין מבצעים נכון אחרי חודש'),5],[T('It looks modern','זה נראה מודרני'),0],[T('Fewer errors on the job','פחות טעויות בעבודה'),5]];
 el.innerHTML=`<p class="ask">${T('A new module “works”. Which evidence would convince you?','יחידת לימוד חדשה "עובדת". אילו ראיות ישכנעו אתכם?')}</p><div class="ev">${c.map((x,i)=>`<button data-e="${i}" aria-pressed="false">${x[0]}</button>`).join('')}</div><div class="case"><i></i></div><p class="res" aria-live="polite"></p><p class="fine">${T('The weights are a teaching device, not research values.','המשקלים נועדו להמחשה, ואינם ערכים מחקריים.')}</p>`;
 const go=()=>{const on=qa(el,'[aria-pressed=true]').map(b=>c[b.dataset.e][1]),s=on.reduce((a,b)=>a+b,0);q(el,'.case i').style.width=Math.min(100,s*7)+'%';
  q(el,'.res').textContent=!on.length?T('No case yet.','אין עדיין טיעון.'):s<4?T('Pleasant, but it says nothing about learning.','נעים, אבל זה לא אומר דבר על למידה.'):s<9?T('Better. Now look at what happens on the job.','יותר טוב. עכשיו בדקו מה קורה בעבודה עצמה.'):T('Strong. Behaviour changed, and it lasted.','חזק. ההתנהגות השתנתה, והשינוי נשמר.')};
 qa(el,'[data-e]').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go()});qa(el,'[data-e]')[0].click()},

'beyond-linear'(el){
 const N={a:[T('First lesson. You ask a question, and the room stays silent.','שיעור ראשון. שאלתם שאלה, והכיתה שותקת.'),[[T('Answer it yourself','עונים בעצמכם'),'b'],[T('Wait ten seconds','מחכים עשר שניות'),'c']]],
 b:[T('They write down your answer. Nobody looks up.','הם רושמים את התשובה. אף אחד לא מרים מבט.'),[[T('Continue with the slides','ממשיכים במצגת'),'d'],[T('Ask pairs to challenge it','מבקשים מזוגות לערער עליה'),'e']]],
 c:[T('A quiet learner offers half an idea.','לומדת שקטה מציעה חצי רעיון.'),[[T('Correct it','מתקנים אותו'),'f'],[T('Ask the group to finish it','מבקשים מהקבוצה להשלים'),'g']]],
 d:[T('You finish on time. A week later, little of it remains.','סיימתם בזמן. כעבור שבוע נשאר מעט מאוד.')],e:[T('The room wakes up. You lost four minutes and gained the class.','הכיתה מתעוררת. איבדתם ארבע דקות והרווחתם אותה.')],
 f:[T('The answer is accurate. She will not speak again today.','התשובה מדויקת. היא לא תדבר שוב היום.')],g:[T('Three learners build the answer together. It is theirs now.','שלושה לומדים בונים יחד את התשובה. עכשיו היא שלהם.')]};
 const XY={a:[50,12],b:[27,48],c:[73,48],d:[14,86],e:[38,86],f:[62,86],g:[86,86]},E=['ab','ac','bd','be','cf','cg'];let path='a';
 const draw=()=>{const k=path.at(-1),n=N[k];el.innerHTML=`<svg class="tree" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${E.map(e=>{const [x,y]=XY[e[0]],[u,v]=XY[e[1]];return `<path class="${path.includes(e)?'on':''}" d="M${x} ${y}C${x} ${(y+v)/2} ${u} ${(y+v)/2} ${u} ${v}"/>`}).join('')}</svg><div class="dots" aria-hidden="true">${Object.keys(XY).map(d=>`<i class="${path.includes(d)?'on':''}${d===k?' now':''}" style="left:${XY[d][0]}%;top:${XY[d][1]}%"></i>`).join('')}</div><div class="say" aria-live="polite"><p>${n[0]}</p>${n[1]?n[1].map(o=>`<button class="btn" data-g="${o[1]}">${o[0]}</button>`).join(''):`<button class="btn" data-g="0">${T('Try another path','לנסות דרך אחרת')}</button>`}</div>`;
  qa(el,'[data-g]').forEach(b=>b.onclick=()=>{path=b.dataset.g==='0'?'a':path+b.dataset.g;draw();q(el,'.btn').focus({preventScroll:true})})};draw()},

'simulation-first'(el){
 const R=[[T('07:40. You lead a navigation exercise. Fog comes in, and one group is late to the checkpoint.','07:40. אתם מובילים תרגיל ניווט. יורד ערפל, וקבוצה אחת מאחרת לנקודה.'),
  [[T('Wait five more minutes','מחכים עוד חמש דקות'),[-15,-25,0],T('Five minutes of silence. You now know less, not more.','חמש דקות של שקט. עכשיו אתם יודעים פחות, לא יותר.')],[T('Stop all groups and make contact','עוצרים את כולם ויוצרים קשר'),[-20,15,5],T('Everyone holds position. The late group answers: safe, but off route.','כולם במקומם. הקבוצה המאחרת עונה: בטוחים, אבל מחוץ לציר.')],[T('Send your co-instructor to look','שולחים את המדריך השני לחפש'),[-10,-35,0],T('Now two parties are out in the fog.','עכשיו יש שני גורמים בתוך הערפל.')]]],
  [T('08:05. Everyone is located. The learners are cold and unsure of themselves.','08:05. כולם אותרו. החניכים קפואים ולא בטוחים בעצמם.'),
  [[T('Cancel and drive back','מבטלים וחוזרים ברכב'),[-5,20,-15],T('Safe. The lesson ends with a question nobody asked.','בטוח. השיעור מסתיים בשאלה שאף אחד לא שאל.')],[T('Debrief now, then a short route together','מתחקרים עכשיו, ואז ציר קצר יחד'),[-20,5,45],T('They name the moment they lost the route. That is the lesson.','הם מזהים את הרגע שבו איבדו את הציר. זה השיעור.')],[T('Continue as planned','ממשיכים כמתוכנן'),[-10,-30,10],T('You save the schedule. The fog has not read it.','הצלתם את הלו"ז. הערפל לא קרא אותו.')]]]];
 let g,r,msg;const L=[T('Time','זמן'),T('Safety','בטיחות'),T('Learning','למידה')];
 const draw=()=>{const end=r>=R.length;el.innerHTML=`${shot(['420 330 1000 562','520 330 620 349','760 420 420 236'][r])}<i class="fog" style="opacity:${[.6,.35,.05][r]}"></i><div class="gauge">${L.map((n,i)=>`<label>${n}<span><i style="width:${g[i]}%" class="${g[i]<40?'low':''}"></i></span></label>`).join('')}</div><div class="simtx" aria-live="polite">${msg?`<p class="con">${msg}</p>`:''}<p>${end?(g[1]>=60&&g[2]>=60?T('Good call. Safety first, then the learning.','החלטה טובה. קודם בטיחות, ואז הלמידה.'):T('It ended. Which decision would you change?','זה נגמר. איזו החלטה הייתם משנים?')):R[r][0]}</p>${end?`<button class="btn" data-c="x">${T('Run it again','להריץ שוב')}</button>`:R[r][1].map((c,i)=>`<button class="btn" data-c="${i}">${c[0]}</button>`).join('')}</div>`;
  qa(el,'[data-c]').forEach(b=>b.onclick=()=>{if(b.dataset.c==='x')return reset();const c=R[r][1][b.dataset.c];g=g.map((v,i)=>Math.max(0,Math.min(100,v+c[1][i])));msg=c[2];r++;draw();q(el,'.btn').focus({preventScroll:true})})};
 const reset=()=>{g=[80,70,25];r=0;msg='';draw()};reset()},

'rapid-prototyping'(el){
 const st=[T('Sketch','סקיצה'),T('Wireframe','שלד'),T('Design','עיצוב'),T('It works','עובד')];let n=0;
 el.innerHTML=opts(st,0)+`<div class="phone s0"><h5>${T('Equipment check','בדיקת ציוד')}</h5><ul>${[T('Radio','מכשיר קשר'),T('Map','מפה'),T('First-aid kit','ערכת עזרה ראשונה')].map(x=>`<li><button type="button" aria-pressed="false"><i></i>${x}</button></li>`).join('')}</ul><div class="bar"><i></i></div><p></p></div>`;
 const ph=q(el,'.phone'),bs=qa(ph,'button'),p=q(ph,'p');
 const up=()=>{const k=bs.filter(b=>b.getAttribute('aria-pressed')==='true').length;q(ph,'.bar i').style.width=k/3*100+'%';p.textContent=n<3?[T('Ten minutes, one pen.','עשר דקות, עט אחד.'),T('What goes where.','מה נמצא איפה.'),T('How it should feel.','איך זה אמור להרגיש.')][n]:k===3?T('Ready to go.','מוכנים ליציאה.'):T('Tap the items: this one is real.','לחצו על הפריטים: זה כבר אמיתי.')};
 bs.forEach(b=>b.onclick=()=>{if(n<3)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');up()});
 onOpt(el,o=>{n=o;ph.className='phone s'+o;bs.forEach(b=>{b.setAttribute('aria-pressed','false');b.disabled=o<3});up()});bs.forEach(b=>b.disabled=true);up()},

'micro-interactions'(el){
 el.innerHTML=opts([T('With feedback','עם משוב'),T('Without','בלי')])+`<div class="mic"><button class="save" type="button"><i></i><span>${T('Save','שמירה')}</span></button><button class="tog" type="button" role="switch" aria-checked="false" aria-label="${T('Notifications','התראות')}"><i></i></button><button class="hold" type="button"><i></i><span>${T('Hold to send','להחזיק כדי לשלוח')}</span></button><label class="code">${T('Type a 4-digit code','הקלידו קוד בן 4 ספרות')}<input id="micro-code" inputmode="numeric" maxlength="4" autocomplete="off"><em>${[0,1,2,3].map(()=>'<i></i>').join('')}</em></label></div><p class="res"></p>`;
 const m=q(el,'.mic'),s=q(el,'.save'),t=q(el,'.tog'),h=q(el,'.hold'),c=q(el,'input'),res=q(el,'.res');let quiet=false,tm;
 const note=()=>res.textContent=quiet?T('Same actions, no answer. Did it work?','אותן פעולות, בלי תשובה. זה עבד?'):T('Every touch gets an answer.','כל נגיעה מקבלת תשובה.');
 onOpt(el,o=>{quiet=!!o;m.classList.toggle('quiet',quiet);note()});note();
 s.onclick=()=>{s.classList.remove('ok');void s.offsetWidth;s.classList.add('ok');if(!quiet)q(s,'span').textContent=T('Saved','נשמר')};
 t.onclick=()=>t.setAttribute('aria-checked',t.getAttribute('aria-checked')!=='true');
 const down=()=>{h.classList.add('go');clearTimeout(tm);tm=setTimeout(()=>{h.classList.add('done');if(!quiet)q(h,'span').textContent=T('Sent','נשלח')},900)},up=()=>{clearTimeout(tm);h.classList.remove('go')};
 h.onpointerdown=down;h.onpointerup=h.onpointerleave=up;h.onkeydown=e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))down()};h.onkeyup=up;
 c.oninput=()=>{c.value=c.value.replace(/\D/g,'');qa(el,'em i').forEach((d,i)=>d.className=i<c.value.length?'on':'');m.classList.toggle('full',c.value.length===4)}},

'dark-mode'(el){
 const ac=['#81c8ca','#afc6ff','#4fe0f2','#b9b2ff'];
 el.innerHTML=`<div class="read"><h5>${T('Reading a contour line','קריאת קו גובה')}</h5><p>${T('Each line joins points of equal height. Where the lines crowd together, the ground is steep.','כל קו מחבר נקודות באותו גובה. במקום שבו הקווים צפופים, השטח תלול.')}</p><svg viewBox="0 0 300 90" aria-hidden="true">${[0,1,2,3,4].map(i=>`<path d="M${10+i*14} 80C${40+i*16} ${10+i*13} ${150+i*6} ${-6+i*16} ${285-i*22} 80" fill="none" stroke="currentColor" stroke-width="2"/>`).join('')}</svg></div>${range('dm-light',T('Surrounding light','אור בסביבה'),18,T('Night','לילה'),T('Sunlight','שמש'))}<div class="sw">${ac.map((c,i)=>`<button type="button" style="background:${c}" aria-label="${T('Accent colour','צבע הדגשה')} ${i+1}" aria-pressed="${!i}"></button>`).join('')}</div>`;
 const r=q(el,'.read'),i=q(el,'input'),go=()=>{const v=+i.value,d=v<50;r.style.setProperty('--b',d?`color-mix(in oklab,#050f1f,#12365f ${v*2}%)`:`color-mix(in oklab,#d3dfec,#ffffff ${(v-50)*2}%)`);r.style.setProperty('--f',d?`color-mix(in oklab,#b4c6da,#ffffff ${v*2}%)`:'#041c36');r.classList.toggle('lite',!d)};
 i.oninput=go;qa(el,'.sw button').forEach((b,n)=>b.onclick=()=>{qa(el,'.sw button').forEach(x=>x.setAttribute('aria-pressed',x===b));r.style.setProperty('--a',ac[n])});r.style.setProperty('--a',ac[0]);go()},

'imperfect-design'(el){
 el.innerHTML=`<svg class="imp" viewBox="0 0 520 330" role="img" aria-label="${T('A drawing that turns from perfect to hand-made','ציור שעובר ממושלם לעבודת יד')}"><filter id="wob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="0"/></filter><g filter="url(#wob)" fill="none" stroke="#041c36" stroke-width="5"><rect x="40" y="40" width="190" height="190" fill="#81c8ca"/><circle cx="300" cy="170" r="92" fill="#eef6fd"/><path d="M330 280L410 90L490 280Z" fill="#0a4488"/><path d="M40 290H490" stroke-width="9"/></g><g class="fix" fill="none" stroke="#1f5eff" stroke-width="4" stroke-linecap="round"><path d="M62 262q70-20 150 2M66 270q80-16 140 0M392 60q26-30 52-6q14 20-10 34"/></g><text x="262" y="180" class="hand">${T('made here','נעשה כאן')}</text></svg>${range('imp-r',T('Perfect to human','ממושלם לאנושי'),65,T('Perfect','מושלם'),T('Human','אנושי'))}`;
 const i=q(el,'input'),go=()=>{q(el,'feDisplacementMap').setAttribute('scale',i.value*.42);q(el,'.fix').style.opacity=Math.max(0,(i.value-35)/50);q(el,'.hand').style.opacity=Math.max(0,(i.value-20)/40)};i.oninput=go;go()},

'matte-textures'(el){
 const still=m=>`<svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="420" fill="${m?'#a9c1e8':'#8fb6ff'}"/><path d="M0 300H600V420H0Z" fill="${m?'#7d9ccf':'#3f7bea'}"/><ellipse cx="330" cy="345" rx="190" ry="18" fill="#041c36" opacity="${m?.22:.4}"/><circle cx="235" cy="235" r="105" fill="${m?'#78b9c4':'url(#gl)'}"/><path d="M340 340V170q0-28 24-36V92h52v42q24 8 24 36v170Z" fill="${m?'#1d4a80':'url(#gb)'}"/>${m?'<path d="M160 160a105 105 0 0 0 40 175a130 130 0 0 1-40-175" fill="#5b98ac" opacity=".6"/><rect width="600" height="420" filter="url(#paper)" opacity=".5"/>':'<ellipse cx="200" cy="185" rx="36" ry="20" fill="#fff" opacity=".95" transform="rotate(-35 200 185)"/><path d="M355 180v140" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/><path d="M0 302H600" stroke="#fff" stroke-width="3" opacity=".6"/>'}</svg>`;
 ba(el,'mat-r',still(0),still(1),T('Gloss','מבריק'),T('Matte','מט'))},

'grain-noise'(el){
 el.innerHTML=`<div class="gr"><i></i></div>${range('gr-r',T('Amount of grain','כמות הגרעיניות'),55,T('Clean','נקי'),T('Grain','גרעיני'))}`;
 const i=q(el,'input'),go=()=>q(el,'.gr i').style.opacity=i.value/100;i.oninput=go;go()},

'expressive-type'(el){
 const M=[[T('Shout','צעקה'),'shout'],[T('Whisper','לחישה'),'whis'],[T('Stretch','מתיחה'),'str'],[T('Fall','נפילה'),'fall'],[T('Crowd','צפיפות'),'crowd']];
 el.innerHTML=`<div class="ex shout"><b></b></div><input id="ex-w" maxlength="9" value="${T('Now','עכשיו')}" aria-label="${T('Your word','המילה שלכם')}">`+opts(M.map(m=>m[0]));
 const x=q(el,'.ex'),i=q(el,'input'),go=()=>{const w=i.value||' ';q(x,'b').innerHTML=x.classList.contains('crowd')?Array(18).fill(esc(w)).join(' '):[...w].map((c,n)=>`<span style="--n:${n}">${esc(c)}</span>`).join('')};
 i.oninput=go;onOpt(el,o=>{x.className='ex '+M[o][1];go()});go()},

'kinetic-type'(el){
 el.innerHTML=`<div class="kin"></div><div class="opts"><input id="kin-w" maxlength="22" value="${T('Check. Breathe. Go.','לבדוק. לנשום. לצאת.')}" aria-label="${T('Your line','המשפט שלכם')}"><button class="btn" aria-pressed="false">${T('Play with sound','לנגן עם צליל')}</button></div>`;
 const k=q(el,'.kin'),i=q(el,'input'),b=q(el,'.btn');let on=false,last=-1,s=[];
 const set=()=>{k.innerHTML=i.value.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span>${esc(c)}</span>`).join('')}</span>`).join(' ');s=qa(k,'.w>span')};i.oninput=set;set();
 b.onclick=()=>{on=!on;b.setAttribute('aria-pressed',on);b.textContent=on?T('Stop','עצירה'):T('Play with sound','לנגן עם צליל')};
 loop(el,t=>{const bt=t/.5,n=Math.floor(bt),hit=Math.exp(-(bt-n)*5);if(on&&n!==last){last=n;tone(110,.25,'sine',.35);if(n%2)tone(2400,.04,'square',.02);if(n%4===3)tone(440,.2,'triangle',.08,.25)}
  s.forEach((e,j)=>{const w=Math.sin(t*3-j*.45);e.style.transform=on?`translateY(${-hit*(j%3+1)*9}px) rotate(${hit*(j%2?8:-8)}deg) scale(${1+hit*.25})`:`translateY(${w*7}px)`;e.style.fontWeight=on?Math.round(400+hit*500):Math.round(650+w*250)})},true)},

/* --- Screening room: s = screen, c = controls --- */
'multi-format'(s,c){
 const F=[['16:9',16/9],['1:1',1],['4:5',.8],['9:16',9/16]];s.innerHTML=shot()+'<div class="crop"><i></i></div>';c.innerHTML=opts(F.map(f=>f[0]),3);
 const go=o=>{const r=F[o][1]/(16/9);q(s,'.crop').style.setProperty('--w',r*100+'%');q(s,'.crop').style.setProperty('--x',o?Math.max(0,Math.min(100-r*100,63-r*50))+'%':'0%')};onOpt(c,go);go(3)},
'documentary'(s,c){
 s.innerHTML=shot('760 380 480 270')+'<p class="sub"></p>';c.innerHTML=opts([T('Staged','מבוים'),T('Documentary','תיעודי')],1);let doc=1;const v=q(s,'svg'),p=q(s,'p');
 const go=o=>{doc=o;s.classList.toggle('glossy',!o);s.classList.toggle('raw',!!o);p.textContent=o?T('“Wait, the wind… okay. So here is where we lost the path.”','"רגע, הרוח… טוב. אז פה איבדנו את השביל."'):T('“Welcome to our professional training programme.”','"ברוכים הבאים לתוכנית ההכשרה המקצועית שלנו."')};onOpt(c,go);go(1);
 loop(s,t=>{const a=doc?1:0;cam(v,770+a*(Math.sin(t*1.7)*7+Math.sin(t*4.3)*3)+(a?0:t*3%60),390+a*(Math.cos(t*2.1)*6+Math.sin(t*5.1)*2),480,270)})},
'vhs'(s,c){
 s.innerHTML=`<div class="vhs">${shot('560 300 720 405')}${shot('560 300 720 405','gh')}<i class="ln"></i><i class="trk"></i><p>PLAY ▶</p><time></time></div>`;c.innerHTML=opts([T('VHS on','VHS פועל'),T('Original','מקור')]);const vs=qa(s,'svg'),tm=q(s,'time'),k=q(s,'.trk');onOpt(c,o=>q(s,'.vhs').classList.toggle('clean',!!o));
 loop(s,t=>{vs.forEach(v=>cam(v,560+t*8%200,300,720,405));k.style.top=(t*23%130-15)+'%';tm.textContent='AUG 14 1994  00:0'+Math.floor(t/60%10)+':'+String(Math.floor(t%60)).padStart(2,'0')})},
'velocity-editing'(s,c){
 s.innerHTML=shot('0 200 800 450')+'<svg class="curve" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path/></svg><i class="ph"></i>';c.innerHTML=opts([T('Velocity','מהירות משתנה'),T('Constant speed','מהירות קבועה')]);const v=q(s,'svg'),ph=q(s,'.ph');let m=0;
 const f=u=>m?u:u<.35?u/.35*.45:u<.7?.45+(u-.35)/.35*.08:.53+(u-.7)/.3*.47;
 const go=o=>{m=o;q(s,'.curve path').setAttribute('d',o?'M0 15H100':'M0 5C15 3 28 3 34 14C38 27 45 27 54 27S66 27 70 14C74 3 90 3 100 5')};onOpt(c,go);go(0);
 loop(s,t=>{const u=t/6%1,x=f(u),z=m?1:u>.35&&u<.7?.62:1;cam(v,x*900+(1-z)*250,200+(1-z)*170,700*z,394*z);ph.style.left=u*100+'%';s.style.setProperty('--blur',!m&&(u<.33||u>.72)?'3px':'0px')})},
'split-screen'(s,c){
 const L=[['1fr 1fr','1fr'],['2.4fr 1fr','1fr'],['1fr 1fr 1fr','1fr'],['1fr 1.6fr','1fr 2fr']],B=['0 0 700 700','700 330 500 400','380 300 420 420','900 420 360 300'];
 s.innerHTML=`<div class="spl">${B.map(b=>`<div>${shot(b)}</div>`).join('')}</div>`;c.innerHTML=opts([T('Pair','זוג'),T('Main and detail','ראשי ופרט'),T('Triptych','טריפטיך'),T('Mosaic','פסיפס')]);
 const g=q(s,'.spl'),n=[2,2,3,4],go=o=>{g.style.gridTemplateColumns=L[o][0];g.style.gridTemplateRows=L[o][1];[...g.children].forEach((d,i)=>d.hidden=i>=n[o])};onOpt(c,go);go(1)},
'long-takes'(s,c){
 s.innerHTML=shot()+'<p class="sub"></p>';c.innerHTML=opts([T('One long take','שוט אחד ארוך'),T('Fast cuts','קאטים מהירים')]);const v=q(s,'svg'),p=q(s,'p');let m=0;const K=[[0,0,800],[760,400,400],[300,300,500],[900,100,700],[560,420,360]];
 onOpt(c,o=>m=o);loop(s,t=>{if(m){const n=Math.floor(t/.9),k=K[n%5];cam(v,k[0],k[1],k[2],k[2]*.5625);p.textContent=T('Cuts: ','קאטים: ')+(n%60)}else{const u=(1-Math.cos(t*.16))/2,w=900-u*520;cam(v,60+u*700,40+u*380,w,w*.5625);p.textContent=T('Cuts: 0','קאטים: 0')}})},
'seamless'(s,c){
 s.innerHTML=`<svg class="mt" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="90"/><g></g></svg><p class="sub"></p>`;c.innerHTML=`<p class="fine">${T('One circle carries every cut. Watch the centre.','עיגול אחד נושא כל קאט. הביטו במרכז.')}</p>`;
 const S=[['#4fe0f2','<circle r="20" fill="#f3f8ff"/>',T('Sun','שמש')],['#041c36','<circle r="20" fill="#81c8ca"/><circle r="14" fill="#0a4488"/><circle r="6" fill="#041c36"/><circle cx="-7" cy="-7" r="3" fill="#fff"/>',T('Lens','עדשה')],['#81c8ca','<circle r="20" fill="#041c36"/><circle r="14" fill="#afc6ff"/><path d="M-14 0H14M0-14V14M-10-10L10 10M-10 10L10-10" stroke="#041c36" stroke-width="2"/>',T('Wheel','גלגל')],['#eef6fd','<circle r="20" fill="#0a4488"/><path d="M0 0V-13M0 0L9 5" stroke="#fff" stroke-width="2.5"/>',T('Clock','שעון')]];
 const g=q(s,'g'),r=q(s,'rect'),p=q(s,'p');let last=-1;loop(s,t=>{const u=t/1.7,n=Math.floor(u)%4,f=u%1;if(n!==last){last=n;g.innerHTML=S[n][1];r.setAttribute('fill',S[n][0]);p.textContent=S[n][2]}const z=1+Math.pow(Math.abs(f-.5)*2,5)*1.6;g.setAttribute('transform',`translate(80 45) rotate(${(u%4)*90}) scale(${z})`)})},
'mini-series'(s,c){
 const E=[[T('The missing checkpoint','הנקודה שנעלמה'),T('They reach the hill. The marker is not there.','הם מגיעים לגבעה. הסימון לא שם.'),'0 0 900 506'],[T('Two maps','שתי מפות'),T('Both maps are correct. Only one is current.','שתי המפות נכונות. רק אחת מעודכנת.'),'300 260 560 315'],[T('Radio silence','דממת קשר'),T('Someone answers. It is not their group.','מישהו עונה. זו לא הקבוצה שלהם.'),'760 400 360 202'],[T('The way back','הדרך חזרה'),T('Now it is your turn to choose the route.','עכשיו תורכם לבחור את הציר.'),'900 60 700 394']];
 c.innerHTML=opts(E.map((e,i)=>T('Episode ','פרק ')+(i+1)));const go=o=>{s.innerHTML=shot(E[o][2])+`<div class="epi"><b>${E[o][0]}</b><p>${E[o][1]}</p></div>`};onOpt(c,go);go(0)},
'narrative-podcast'(s,c){
 const L=[T('It is four in the morning, and the generator stops.','ארבע לפנות בוקר, והגנרטור נעצר.'),T('In the dark, someone laughs. Then nobody does.','בחושך מישהו צוחק. ואז כבר לא.'),T('“I knew that sound,” she says. “I had ignored it for a week.”','"הכרתי את הצליל הזה", היא אומרת. "התעלמתי ממנו שבוע."')];
 s.innerHTML=`<div class="pod"><div class="wv">${Array.from({length:48},(_,i)=>`<i style="height:${18+Math.abs(Math.sin(i*1.7)*Math.cos(i*.6))*80}%"></i>`).join('')}</div>${L.map(l=>`<p>${l}</p>`).join('')}</div>`;c.innerHTML=`<div class="opts"><button class="btn">${T('Play the scene, with sound','לנגן את הסצנה, עם צליל')}</button></div><p class="fine">${T('A fictional sample scene.','סצנה בדיונית לדוגמה.')}</p>`;
 const b=qa(s,'.wv i'),p=qa(s,'.pod p');let st=0,beat=-1;const show=u=>{b.forEach((e,i)=>e.classList.toggle('on',i/48<=u));p.forEach((e,i)=>e.classList.toggle('on',u>0&&u>=i/3&&u<(i+1)/3))};show(.2);
 q(c,'button').onclick=()=>{st=performance.now();beat=-1};loop(s,()=>{if(!st)return;const u=(performance.now()-st)/12000;if(u>1){st=0;show(.2);return}show(u);const n=Math.floor(u*24);if(n!==beat){beat=n;if(u<.3)tone(62,.45,'sawtooth',.04*(1-u*3));else if(n%3===0)tone([220,196,262][n%9/3|0],1.2,'sine',.05)}},true)},
'multi-platform-audio'(s,c){
 const w=n=>`<div class="wv">${Array.from({length:n},(_,i)=>`<i class="on" style="height:${20+Math.abs(Math.sin(i*2.1)*Math.cos(i*.4))*75}%"></i>`).join('')}</div>`,qt=T('“The best debrief starts with a question, not an answer.”','"התחקיר הטוב ביותר מתחיל בשאלה, לא בתשובה."');
 const F=[`<div class="mp">${w(60)}<b>${T('Full episode, 24 min','פרק מלא, 24 דק\'')}</b></div>`,`<div class="mp sq">${w(18)}<b>${T('Clip, 40 sec','קטע, 40 שנ\'')}</b></div>`,`<div class="mp tx"><p>${T('02:14  So what went wrong?','02:14  אז מה השתבש?')}</p><p><mark>${T('02:19  The best debrief starts with a question.','02:19  התחקיר הטוב ביותר מתחיל בשאלה.')}</mark></p><p>${T('02:26  And then you wait.','02:26  ואז מחכים.')}</p></div>`,`<div class="mp qt"><p>${qt}</p></div>`];
 c.innerHTML=opts([T('Episode','פרק'),T('Clip','קטע'),T('Transcript','תמלול'),T('Quote card','כרטיס ציטוט')])+`<p class="fine">${T('Sample content.','תוכן לדוגמה.')}</p>`;const go=o=>s.innerHTML=F[o];onOpt(c,go);go(0)}
};
// Before-and-after comparison
function ba(el,id,a,b,la,lb){el.innerHTML=`<div class="ba" dir="ltr"><div>${a}</div><div class="top">${b}</div><i></i><input type="range" id="${id}" min="0" max="100" value="52" aria-label="${la} / ${lb}"><span>${la}</span><span>${lb}</span></div>`;const r=q(el,'input'),go=()=>q(el,'.ba').style.setProperty('--p',r.value+'%');r.oninput=go;go()}

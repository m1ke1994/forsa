(()=>{'use strict';
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)],lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>x*x*(3-2*x),easeOut=x=>1-Math.pow(1-x,3);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:600px)');
const characters=[
{name:'Алекс Берг',num:1,position:'ВР',role:'Вратарь',group:'gk',rating:87,stats:[89,87,83,90,64,88],pic:0,desc:'Последний рубеж. Реакция, выбор позиции, начало атаки.'},
{name:'Лера Морозова',num:3,position:'ЛЗ',role:'Левый защитник',group:'def',rating:84,stats:[87,55,78,80,85,81],pic:1,desc:'Контролирует левый фланг и подключается к атакам.'},
{name:'Макс Орлов',num:4,position:'ЦЗ',role:'Центральный защитник',group:'def',rating:85,stats:[76,52,71,68,90,87],pic:2,desc:'Выигрывает единоборства и закрывает опасные зоны.'},
{name:'Лука Север',num:5,position:'ЦЗ',role:'Центральный защитник',group:'def',rating:86,stats:[79,47,74,72,91,89],pic:3,desc:'Страхует партнёров, читает игру и начинает розыгрыш.'},
{name:'Дани Кинг',num:2,position:'ПЗ',role:'Правый защитник',group:'def',rating:84,stats:[91,62,81,84,82,80],pic:4,desc:'Скорость на правом фланге, поддержка в защите и атаке.'},
{name:'Тим Марков',num:6,position:'ЦОП',role:'Опорный полузащитник',group:'mid',rating:85,stats:[77,72,88,84,88,85],pic:5,desc:'Контроль центра и переход из обороны в атаку.'},
{name:'Мирон Лис',num:8,position:'ЦП',role:'Центральный полузащитник',group:'mid',rating:88,stats:[83,82,92,89,76,80],pic:6,desc:'Режиссёр игры: темп, точность паса и движение.'},
{name:'Майя Рэй',num:10,position:'ЦАП',role:'Атакующий полузащитник',group:'mid',rating:89,stats:[88,86,92,93,62,76],pic:7,desc:'Создаёт моменты, видит свободные зоны и партнёров.'},
{name:'Роман Вега',num:11,position:'ЛВ',role:'Левый вингер',group:'atk',rating:86,stats:[94,82,81,90,45,73],pic:8,desc:'Резкий старт, филигранный дриблинг и ширина атаки.'},
{name:'Артём Волк',num:9,position:'НАП',role:'Центральный нападающий',group:'atk',rating:90,stats:[93,94,80,88,45,86],pic:9,desc:'Открывается за спинами защитников и завершает атаки.'},
{name:'Саша Лайт',num:7,position:'ПВ',role:'Правый вингер',group:'atk',rating:87,stats:[96,85,82,91,43,78],pic:10,desc:'Ускорение, обыгрыш один в один и передачи в штрафную.'}
];
const reserves=[
{name:'Никита Рощин',num:12,position:'ВР',role:'Вратарь',group:'gk',rating:83,stats:[85,83,79,86,60,82],pic:0,bench:true,desc:'Готов к выходу на поле, уверенно действует на линии ворот.'},
{name:'Илья Громов',num:14,position:'ЦЗ',role:'Центральный защитник',group:'def',rating:82,stats:[78,55,72,70,85,84],pic:1,bench:true,desc:'Поддерживает оборону и надёжно ведёт единоборства.'},
{name:'Алина Белова',num:15,position:'ЦП',role:'Центральный полузащитник',group:'mid',rating:85,stats:[83,75,89,87,74,78],pic:2,bench:true,desc:'Связывает линии команды, ищет свободное пространство.'},
{name:'Денис Ким',num:16,position:'ПВ',role:'Правый вингер',group:'atk',rating:84,stats:[93,81,79,86,48,76],pic:3,bench:true,desc:'Добавляет скорости и глубины атаке с правого фланга.'},
{name:'Кирилл Соколов',num:18,position:'НАП',role:'Нападающий',group:'atk',rating:86,stats:[88,91,76,84,45,87],pic:4,bench:true,desc:'Быстро находит момент для удара и помогает прессингу.'}
];
const allPlayers=[...characters,...reserves];
const labels=['СКР','УДР','ПАС','ДРБ','ЗАЩ','ФИЗ'],longLabels=['Скорость','Удар','Пас','Дриблинг','Защита','Физика'],gkLabels=['НЫР','ЛОВ','УДР','РЕФ','СКР','ПОЗ'],gkLong=['Нырки','Ловля','Выбивание','Реакция','Скорость','Позиция'];
const sprite=p=>`background-image:url('${p.bench?'bench-portraits.webp':p.pic<6?'xi-a.webp':'xi-b.webp'}');background-position:${p.pic%6%3*50}% ${Math.floor((p.pic%6)/3)*100}%`;
const formationMap={
433:[[48,87],[14,66],[37,70],[63,70],[86,66],[50,49],[26,38],[74,38],[17,14],[50,10],[83,14]],
442:[[50,87],[14,68],[37,70],[63,70],[86,68],[40,48],[60,48],[83,41],[17,41],[37,13],[63,13]],
352:[[50,87],[21,66],[50,68],[79,66],[89,39],[35,43],[50,39],[65,43],[11,39],[36,13],[64,13]]
};
const tacticalRoles={433:['ВР','ЛЗ','ЦЗ','ЦЗ','ПЗ','ЦОП','ЦП','ЦАП','ЛВ','НАП','ПВ'],442:['ВР','ЛЗ','ЦЗ','ЦЗ','ПЗ','ЦП','ЦП','ПП','ЛП','НАП','НАП'],352:['ВР','ЦЗ','ЦЗ','ЦЗ','ПП','ЦП','ЦОП','ЦАП','ЛП','НАП','НАП']};
let selectedForm='433',currentPlayer=0,filter='all';
const field=q('#field-cards'),grid=q('#collection-grid');
field.innerHTML=characters.map((p,i)=>`<div class="field-slot" data-field="${i}"><button type="button" class="field-player" data-player="${i}" data-group="${p.group}" aria-label="Профиль: ${p.name}, ${p.role}"><div class="field-card-edge"><div class="field-card-inner"><div class="field-face" style="${sprite(p)}"></div><span class="field-number">${p.rating}</span><span class="field-position">${p.position} · ${p.num}</span></div></div></button></div>`).join('');
const statIndex=p=>p.group==='gk'?[0,1,3]:[0,1,2];
const collectionMarkup=(p,i)=>`<div class="xi-slot" data-xi="${i}" style="--delay:${(i%6)*55}ms"><div class="xi-tilt"><button class="xi-card" aria-label="Перевернуть карточку: ${p.name}" aria-pressed="false"><div class="xi-face"><div class="xi-inner"><div class="xi-portrait" style="${sprite(p)}"></div><div class="xi-rating">${p.rating}<small>${p.position} · ${p.num}</small></div><span class="crest xi-logo"></span><div class="xi-info"><small>${p.bench?'FORSA · ЗАПАС':'FORSA XI'}</small><strong>${p.name}</strong><div class="xi-trio">${statIndex(p).map(n=>`<span>${(p.group==='gk'?gkLabels:labels)[n]}<b>${p.stats[n]}</b></span>`).join('')}</div></div></div></div><div class="xi-face xi-back"><div class="xi-inner"><span class="crest"></span><small>${p.bench?'ЗАПАС · КОНЦЕПТ':'FORSA XI · КОНЦЕПТ'}</small><strong>${p.num} · ${p.position}</strong><p>${p.role}<br>${p.desc}</p><small>НАЖАТЬ, ЧТОБЫ ВЕРНУТЬ</small></div></div></button></div><button class="xi-cta" data-player="${i}">Характеристики</button></div>`;
const xiObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');xiObserver.unobserve(e.target)}}),{threshold:.12});
function bindCardGrid(root){qa('.xi-slot',root).forEach(el=>{xiObserver.observe(el);const b=q('.xi-card',el),tilt=q('.xi-tilt',el);b.onclick=()=>{b.classList.toggle('flipped');b.setAttribute('aria-pressed',String(b.classList.contains('flipped')))};tilt.addEventListener('pointermove',ev=>{if(ev.pointerType==='touch'||reduceMotion.matches)return;const rect=tilt.getBoundingClientRect(),x=(ev.clientX-rect.left)/rect.width,y=(ev.clientY-rect.top)/rect.height;tilt.style.transform=`rotateY(${(x-.5)*16}deg) rotateX(${(.5-y)*16}deg)`;tilt.style.setProperty('--mx',x*100+'%');tilt.style.setProperty('--my',y*100+'%')});tilt.addEventListener('pointerleave',()=>tilt.style.transform='')});qa('[data-player]',root).forEach(b=>b.onclick=()=>openProfile(+b.dataset.player))}
function renderCollection(){grid.innerHTML=characters.map((p,i)=>({p,i})).filter(({p})=>filter==='all'||p.group===filter).map(({p,i})=>collectionMarkup(p,i)).join('');const n=qa('.xi-slot',grid).length;q('#collection-count').textContent=n+(n===1?' ИГРОК':n>=2&&n<=4?' ИГРОКА':' ИГРОКОВ');bindCardGrid(grid)}
const benchGrid=q('#bench-grid');benchGrid.innerHTML=reserves.map((p,i)=>collectionMarkup(p,i+characters.length)).join('');bindCardGrid(benchGrid);
qa('.collection-filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.role;qa('.collection-filters button').forEach(a=>{let selected=a===b;a.classList.toggle('selected',selected);a.setAttribute('aria-pressed',String(selected))});renderCollection()});renderCollection();
const playerDialog=q('#cin-player-dialog');
function setProfile(i){currentPlayer=(i+allPlayers.length)%allPlayers.length;const p=allPlayers[currentPlayer];q('#cin-player-name').textContent=p.name;q('#cin-player-position').textContent=(p.bench?'Запасной · ':'')+p.role+' · № '+p.num+' · '+p.desc;q('.cin-profile-photo').style.cssText=sprite(p);q('.cin-profile-rating').textContent=p.rating;q('#cin-stats').innerHTML=p.stats.map((v,n)=>`<div class="cin-stat"><span>${(p.group==='gk'?gkLong:longLabels)[n]}</span><i><b style="width:${v}%"></b></i><strong>${v}</strong></div>`).join('')}
function openProfile(i){setProfile(i);if(!playerDialog.open)playerDialog.showModal()}
qa('[data-player]',field).forEach(b=>b.onclick=()=>openProfile(+b.dataset.player));q('#cin-prev').onclick=()=>setProfile(currentPlayer-1);q('#cin-next').onclick=()=>setProfile(currentPlayer+1);
q('#lineup-average').textContent=Math.round(characters.reduce((a,p)=>a+p.rating,0)/characters.length);
function setFormation(key){selectedForm=key;q('#arena-formation').textContent=key.split('').join('-');qa('.field-slot',field).forEach((el,i)=>{const [x,y]=formationMap[key][i];el.style.left=x+'%';el.style.top=y+'%';q('.field-position',el).textContent=tacticalRoles[key][i]+' · '+characters[i].num});qa('[data-squad-form]').forEach(b=>{b.classList.toggle('selected',b.dataset.squadForm===key);b.setAttribute('aria-pressed',String(b.dataset.squadForm===key))});}
qa('[data-squad-form]').forEach(b=>b.onclick=()=>{setFormation(b.dataset.squadForm);queue()});setFormation('433');
q('#lineup-view').onclick=()=>q('#bench').scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'});
const film=q('.film-intro'),screen=q('.film-screen'),shots=qa('.film-shot'),copy=q('.film-copy'),sceneButtons=qa('[data-scene]'),arena=q('.cin-squad'),arenaStage=q('.squad-sticky');
const scenes=[{label:'ФК ФОРСА · МОСКВА',heading:'До первого<br><em>свистка.</em>',desc:'Момент, когда весь мир замирает. А твоя команда делает первый шаг.'},{label:'СТАДИОН · МОМЕНТ НАСТУПИЛ',heading:'Весь мир<br><em>на поле.</em>',desc:'Одна игра. Бесконечное число возможностей. Почувствуй энергию футбола.'},{label:'ОДНА КОМАНДА · ОДНА ЦЕЛЬ',heading:'Наша<br><em>команда.</em>',desc:'Одиннадцать позиций. Одна цель. Вместе — Форса.'}];let activeScene=0;
function chooseScene(i){if(i===activeScene)return;activeScene=i;q('#film-title').innerHTML=scenes[i].heading;q('#film-kicker').textContent=scenes[i].label;q('#film-desc').textContent=scenes[i].desc;q('#scene-index').textContent='0'+(i+1);sceneButtons.forEach((b,j)=>{b.classList.toggle('current',i===j);b.setAttribute('aria-current',i===j?'step':'false')})}
sceneButtons.forEach((b,i)=>b.onclick=()=>{const r=film.getBoundingClientRect(),travel=Math.max(1,film.offsetHeight-screen.offsetHeight);window.scrollTo({top:window.scrollY+r.top+(i/2)*travel,behavior:'smooth'})});
let frameQueued=false;let filmProgress=0;let visibleFilm=true;
const walkStage=q('.walk-stage'),walkCard=q('#walk-card'),walkDossier=q('.walk-dossier'),walkShade=q('.walk-shade'),walkBeam=q('.walk-beam'),viewport=q('.field-viewport'),walkSteps=q('#walk-steps');
const slots=qa('.field-slot',field),fieldButtons=slots.map(el=>q('.field-player',el));
const mix=(a,b,t)=>a+(b-a)*t;
let lastWalkIndex=-1,lastCount=-1,lastPhase=-1;
walkSteps.innerHTML=characters.map((player,i)=>`<button type="button" class="walk-step" data-walk="${i}" aria-label="Представить ${player.name}, номер ${player.num}">${player.num}</button>`).join('');
const stepButtons=qa('.walk-step',walkSteps);
function walkRange(){return Math.max(1,arena.offsetHeight-arenaStage.offsetHeight)}
function scrollWalk(progress){if(reduceMotion.matches){applyField(1);return}const top=scrollY+arena.getBoundingClientRect().top-parseFloat(getComputedStyle(arenaStage).top||0);window.scrollTo({top:top+walkRange()*lim(progress),behavior:'smooth'})}
stepButtons.forEach((b,i)=>b.onclick=()=>scrollWalk((i+.43-.15)/11.7));
q('#walk-skip').onclick=()=>scrollWalk(.975);
q('#arena-replay').onclick=()=>scrollWalk(0);
function chooseWalk(i){if(i===lastWalkIndex)return;lastWalkIndex=i;const p=characters[i];q('#walk-role').textContent=p.role;q('#walk-name').textContent=p.name;q('#walk-number').textContent=p.num;q('#walk-desc').textContent=p.desc;q('#walk-rating').textContent=p.rating;q('#walk-pos').textContent=p.position;q('#walk-card-name').textContent=p.name;q('.walk-card-portrait').style.cssText=sprite(p)}
function applyField(p){
 const v=reduceMotion.matches?1:lim(p),timeline=Math.min(11.7,v*11.7+.15),done=timeline>=11,index=Math.min(10,Math.floor(timeline)),t=done?1:timeline-index;
 const incoming=smooth(lim(t/.26)),fly=smooth(lim((t-.58)/.40)),land=smooth(lim((t-.88)/.10)),count=done?11:index+(t>=.98?1:0);
 if(count!==lastCount){lastCount=count;q('#walk-count').textContent=count;q('#arena-status').textContent=count===11?'КОМАНДА ГОТОВА':'ВЫХОД НА ПОЛЕ';q('#walk-hint').textContent=count===11?'Нажмите на игрока, чтобы открыть его профиль.':'Прокручивайте страницу, чтобы представить каждого игрока.'}
 q('.arena-progress i').style.width=(count/11*100)+'%';
 stepButtons.forEach((b,i)=>{b.classList.toggle('completed',i<count);b.classList.toggle('current',!done&&i===index);b.setAttribute('aria-current',!done&&i===index?'step':'false')});
 fieldButtons.forEach((b,i)=>{let visibility=done||i<index?1:i===index?land:0;b.style.opacity=visibility;b.style.transform=`scale(${.78+.22*visibility})`;b.style.visibility=visibility>.02?'visible':'hidden';b.style.pointerEvents=visibility>.95?'auto':'none';b.tabIndex=visibility>.95?0:-1});
 q('.field-plane').style.setProperty('--field-tilt',((1-v)*4)+'deg');
 if(done){walkStage.style.visibility='hidden';walkStage.style.opacity='0';arenaStage.classList.add('walk-complete');return}
 arenaStage.classList.remove('walk-complete');chooseWalk(index);walkStage.style.visibility='visible';walkStage.style.opacity='1';
 const vr=viewport.getBoundingClientRect(),target=slots[index].getBoundingClientRect(),base=walkCard.offsetWidth;
 if(!vr.width||!base)return;
 const small=innerWidth<=650,centerX=vr.width*(small?.5:.66),centerY=vr.height*(small?.55:.49);
 const x=mix(centerX+(index%2===0?-1:1)*vr.width*.22*(1-incoming),target.left+target.width/2-vr.left,fly);
 const y=mix(centerY+vr.height*.19*(1-incoming),target.top+target.height/2-vr.top,fly);
 const scale=mix(mix(.55,1,incoming),target.width/base,fly);
 const rotateY=(index%2===0?-1:1)*(68*(1-incoming)+26*Math.sin(fly*Math.PI));
 walkCard.style.left=x+'px';walkCard.style.top=y+'px';walkCard.style.transform=`translate(-50%,-50%) perspective(1100px) translateZ(${-140*(1-incoming)}px) rotateY(${rotateY}deg) rotateX(${-14*(1-incoming)+13*Math.sin(fly*Math.PI)}deg) rotateZ(${(index%2===0?-1:1)*4*Math.sin(fly*Math.PI)}deg) scale(${scale})`;
 walkCard.style.opacity=String((.24+.76*incoming)*(1-land));
 const a=(.25+.75*incoming)*(1-fly);
 walkDossier.style.opacity=a;walkDossier.style.transform=`translate3d(${-24*(1-incoming)}px,${12*fly}px,0)`;
 walkShade.style.opacity=String(.79*a);walkBeam.style.opacity=String(.85*a);walkCard.style.setProperty('--glint',String(Math.sin(incoming*Math.PI)*.7+Math.sin(fly*Math.PI)*.38));
}
function animateScroll(){frameQueued=false;const y=window.scrollY,r=film.getBoundingClientRect(),distance=Math.max(1,film.offsetHeight-screen.offsetHeight),p=reduceMotion.matches?0:lim(-r.top/distance);filmProgress=p;visibleFilm=r.bottom>0&&r.top<innerHeight;
const cut1=smooth(lim((p-.20)/.22)),cut2=smooth(lim((p-.63)/.22));const opacity=[1-cut1,cut1*(1-cut2),cut2];shots.forEach((shot,i)=>{shot.style.opacity=opacity[i];q('.shot-image',shot).style.transform=`scale(${1.035+.15*lim(p*2-i*.78)}) translate3d(${(i-1)*p*1.6}%,${p*1.4}%,0)`});chooseScene(p<.31?0:p<.74?1:2);
const edge1=1-lim(Math.abs(p-.31)/.08),edge2=1-lim(Math.abs(p-.74)/.08),edge=Math.max(edge1,edge2);copy.style.opacity=String(1-.64*edge);copy.style.transform=`translate3d(0,${6*edge-8*p}px,0)`;sceneButtons.forEach((b,i)=>b.style.setProperty('--fill',String(lim(p*3-i))));
const ar=arena.getBoundingClientRect(),stickyTop=parseFloat(getComputedStyle(arenaStage).top)||0;const progress=lim((stickyTop-ar.top)/walkRange());if(ar.bottom>0&&ar.top<innerHeight)applyField(progress);else if(ar.bottom<=0)applyField(1);else applyField(0);
const inter=q('.cin-interlude'),ir=inter.getBoundingClientRect();if(!reduceMotion.matches&&ir.bottom>0&&ir.top<innerHeight){q('.interlude-img').style.transform=`scale(1.09) translateY(${lim((innerHeight-ir.top)/(innerHeight+ir.height))*36-18}px)`}}
function queue(){if(!frameQueued){frameQueued=true;requestAnimationFrame(animateScroll)}}
window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);queue();
// A sparse optical dust pass gives the scene real moving depth without video downloads.
const canvas=q('#film-particles'),ctx=canvas.getContext('2d');let particleWidth=0,particleHeight=0,particles=[],lastPaint=0;
function resizeParticles(){let box=canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio,1.35);particleWidth=box.width;particleHeight=box.height;canvas.width=Math.max(1,Math.floor(box.width*scale));canvas.height=Math.max(1,Math.floor(box.height*scale));ctx.setTransform(scale,0,0,scale,0,0);particles=Array.from({length:mobile.matches?28:62},()=>({x:Math.random()*particleWidth,y:Math.random()*particleHeight,r:.35+Math.random()*1.5,z:.15+Math.random()*.8,s:Math.random()*1.4+.2}))}
function dust(t){if(!reduceMotion.matches&&visibleFilm&&t-lastPaint>32){lastPaint=t;ctx.clearRect(0,0,particleWidth,particleHeight);for(const d of particles){d.x+=.12+d.z*.5;d.y-=.12+d.s*.19;if(d.x>particleWidth+20)d.x=-10;if(d.y<-10)d.y=particleHeight+10;const a=.08+(.12+.28*d.z)*(1+Math.sin(t*.001+d.x*.013))*.5;ctx.fillStyle=`rgba(236,186,91,${a})`;ctx.beginPath();ctx.arc(d.x+(filmProgress*18*d.z),d.y,d.r,0,Math.PI*2);ctx.fill()}}requestAnimationFrame(dust)}
if(ctx&&!reduceMotion.matches){resizeParticles();window.addEventListener('resize',resizeParticles);requestAnimationFrame(dust)}
})();

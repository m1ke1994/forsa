<script setup>
import {ref,computed,onMounted,onUnmounted,inject} from 'vue'
import {img} from '../data'
const book=inject('book'),root=ref(null),screen=ref(null),current=ref(0)
const scenes=[
 {label:'ФК Форса · Москва',title:'Футбол — это',accent:'характер',desc:'Детская футбольная академия. От первой тренировки до командной игры.',photo:'hero.webp',name:'Характер'},
 {label:'Путь на поле',title:'До первого',accent:'свистка',desc:'Каждая большая игра начинается с первого шага.',photo:'tunnel.webp',name:'Тоннель'},
 {label:'Время игры',title:'Игра',accent:'начинается',desc:'Тренировки, матчи и командный дух.',photo:'stadium.webp',name:'Стадион'},
 {label:'Одна команда · одна цель',title:'Наша',accent:'команда',desc:'Вместе — Форса.',photo:'team-xi.webp',name:'Команда'}
]
const motion=matchMedia('(prefers-reduced-motion: reduce)'),reduced=ref(motion.matches),active=computed(()=>scenes[current.value])
let raf=0
function measure(){
 raf=0;if(!root.value||!screen.value||reduced.value)return
 const rect=root.value.getBoundingClientRect(),travel=Math.max(1,root.value.offsetHeight-screen.value.offsetHeight),top=parseFloat(getComputedStyle(screen.value).top)||0
 const progress=Math.min(1,Math.max(0,(-rect.top+top)/travel))
 current.value=Math.min(scenes.length-1,Math.floor(progress*scenes.length))
 const local=Math.min(1,progress*scenes.length-current.value)
 screen.value.style.setProperty('--shot-progress',local.toFixed(3))
}
function queue(){if(!raf)raf=requestAnimationFrame(measure)}
function choose(i){
 if(reduced.value){current.value=i;return}
 const travel=root.value.offsetHeight-screen.value.offsetHeight
 const top=root.value.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(screen.value).top)||0)
 window.scrollTo({top:top+travel*(i===0?0:(i+.45)/scenes.length),behavior:'smooth'})
}
function motionChange(){reduced.value=motion.matches;queue()}
onMounted(()=>{window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);motion.addEventListener?.('change',motionChange);measure()})
onUnmounted(()=>{window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);motion.removeEventListener?.('change',motionChange);cancelAnimationFrame(raf)})
</script>
<template>
 <section ref="root" class="cinema-journey" :class="{reduced}" aria-label="ФК Форса — знакомство с клубом">
  <div ref="screen" class="cinema-stage" :class="'cinema-shot-'+current">
   <div class="cinema-art">
    <img v-for="(s,i) in scenes" :key="s.photo" :src="img(s.photo)" :alt="i===current?s.name+' — художественная визуализация клуба':''" :aria-hidden="i!==current" :class="{active:i===current}" width="1672" height="941" :fetchpriority="i===0?'high':'low'" :loading="i===0?'eager':'lazy'" decoding="async">
   </div>
   <div class="cinema-vignette" aria-hidden="true"></div>
   <div class="cinema-copy">
    <Transition name="cinema-text" mode="out-in">
     <div :key="current" class="cinema-lines">
      <p class="cinema-kicker"><span></span>{{active.label}}</p>
      <h1>{{active.title}}<br><em>{{active.accent}}</em></h1>
      <p class="cinema-description">{{active.desc}}</p>
     </div>
    </Transition>
    <div class="actions cinema-actions"><button class="btn gold" @click="book()">На первую тренировку</button><RouterLink class="btn outline" to="/#squad">Смотреть состав <span aria-hidden="true">→</span></RouterLink></div>
   </div>
   <div class="cinema-controls">
    <div class="cinema-pagination"><span>{{String(current+1).padStart(2,'0')}}</span><small>/ 04</small></div>
    <div class="cinema-tabs" aria-label="Киносцены">
     <button v-for="(s,i) in scenes" :key="s.name" :class="{active:i===current,passed:i<current}" :aria-pressed="i===current" @click="choose(i)"><span>{{s.name}}</span><span class="cinema-timeline" aria-hidden="true"></span></button>
    </div>
    <a class="cinema-skip" href="#academy">К академии <span aria-hidden="true">↓</span></a>
   </div>
  </div>
 </section>
</template>
<style scoped>
.cinema-journey{height:258vh;position:relative;background:#090c09}
.cinema-stage{--shot-progress:0;position:sticky;top:var(--head);height:calc(100svh - var(--head));min-height:520px;overflow:hidden;isolation:isolate;display:flex;align-items:center;padding:clamp(28px,5vw,76px) max(var(--gutter),calc((100% - var(--content))/2)) 92px;background:#0b0d0a}
.cinema-art{position:absolute;inset:0;z-index:-3;overflow:hidden}
.cinema-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;opacity:0;transition:opacity 1.15s ease;pointer-events:none}
.cinema-art img.active{opacity:1}
.cinema-vignette{position:absolute;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(90deg,#090b09f0 0%,#090b09a0 33%,transparent 66%),linear-gradient(0deg,#090b09 0%,transparent 25%)}
.cinema-shot-1 .cinema-vignette,.cinema-shot-2 .cinema-vignette{background:linear-gradient(0deg,#080b09 0%,#090b09c4 19%,transparent 53%),linear-gradient(90deg,#090b0980,transparent 58%)}
.cinema-shot-1,.cinema-shot-2{align-items:flex-end}
.cinema-shot-3 .cinema-art{left:34%;right:2%;bottom:82px}
.cinema-shot-3 .cinema-vignette{background:linear-gradient(90deg,#090b09 0%,#090b09 30%,transparent 41%),linear-gradient(0deg,#090b09 0%,transparent 28%)}
.cinema-copy{position:relative;width:min(470px,43%);z-index:1}
.cinema-shot-3 .cinema-copy{width:31%}
.cinema-kicker{display:flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.1em;color:var(--gold);font-weight:600;margin:0 0 20px}
.cinema-kicker>span{width:24px;height:1px;background:var(--gold)}
.cinema-lines h1{font-size:clamp(39px,4.7vw,68px);font-weight:600;line-height:1.04;letter-spacing:-.043em;margin:0 0 19px;text-wrap:balance;color:#f6f2e8}
.cinema-lines h1 em{font-family:Georgia,'Times New Roman',serif;color:#e4c48c;font-style:italic;letter-spacing:-.05em}
.cinema-description{font-size:clamp(14px,1.3vw,17px);line-height:1.65;color:#d0cfc4;max-width:350px;margin:0 0 24px}
.cinema-actions{gap:9px}
.cinema-actions .btn{min-height:46px;font-size:13px;border-radius:4px;padding:12px 16px}
.cinema-actions .outline{gap:10px;background:#0b0e0bbd}
.cinema-controls{position:absolute;bottom:0;left:max(var(--gutter),calc((100% - var(--content))/2));right:max(var(--gutter),calc((100% - var(--content))/2));display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:clamp(16px,3vw,40px);padding:16px 0 22px;border-top:1px solid #e0c39745}
.cinema-pagination{display:flex;align-items:baseline;gap:4px;white-space:nowrap;color:var(--gold)}
.cinema-pagination>span{font:400 29px/1 Georgia,serif}
.cinema-pagination small{font-size:11px;color:#b1b1a6}
.cinema-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
.cinema-tabs button{display:flex;flex-direction:column;gap:9px;padding:5px 0 0;border:0;background:none;color:#b6b7aa;text-align:left;font-size:12px;min-width:0}
.cinema-tabs button.active{color:var(--gold)}
.cinema-timeline{display:block;width:100%;height:2px;background:#d8bf8d34;position:relative}
.cinema-timeline::after{content:'';position:absolute;inset:0;background:var(--gold);transform:scaleX(0);transform-origin:left}
.cinema-tabs button.passed .cinema-timeline::after{transform:scaleX(1)}
.cinema-tabs button.active .cinema-timeline::after{transform:scaleX(max(.03,var(--shot-progress)))}
.cinema-skip{font-size:12px;color:#d7c6a9;white-space:nowrap;display:flex;align-items:center;gap:9px}
.cinema-skip span{display:grid;place-items:center;width:30px;height:30px;border:1px solid var(--line);border-radius:50%;font-size:17px}
.cinema-text-enter-active,.cinema-text-leave-active{transition:opacity .28s ease,transform .28s ease}
.cinema-text-enter-from{opacity:0;transform:translateY(12px)}
.cinema-text-leave-to{opacity:0;transform:translateY(-7px)}
.cinema-journey.reduced{height:auto}
.cinema-journey.reduced .cinema-stage{position:relative;top:0}
@media(min-width:651px){
 .cinema-shot-3 .cinema-art img.active{height:auto;top:50%;bottom:auto;transform:translateY(-50%);mask-image:linear-gradient(to bottom,transparent,black 4%,black 92%,transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,black 4%,black 92%,transparent)}
}
@media(min-width:901px){
 .cinema-shot-0 .cinema-art img.active,.cinema-shot-1 .cinema-art img.active,.cinema-shot-2 .cinema-art img.active{transform:scale(calc(1 + .025 * var(--shot-progress)))}
}
@media(max-width:900px) and (min-width:651px){
 .cinema-copy{width:46%}
 .cinema-shot-3 .cinema-copy{width:35%}
 .cinema-controls{gap:15px}.cinema-tabs{gap:12px}
 .cinema-lines h1{font-size:clamp(38px,5vw,51px)}
}
@media(max-width:650px){
 .cinema-journey{height:238vh}
 .cinema-stage{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:0 20px 72px;min-height:510px}
 .cinema-art,.cinema-shot-3 .cinema-art{position:relative;inset:auto;left:auto;right:auto;bottom:auto;margin-inline:-20px;height:48%;min-height:188px;flex-shrink:0;z-index:-1;background:#0b0d0a}
 .cinema-art img{object-fit:contain}
 .cinema-shot-3{background:linear-gradient(180deg,#0b0d0ac9,#0b0d0af5),url('/images/stadium.webp') center/cover}
 .cinema-shot-3 .cinema-art{background:transparent}
 .cinema-shot-3 .cinema-copy{justify-content:flex-start;padding-top:27px}
 .cinema-shot-0 .cinema-art img:first-child{object-fit:cover;object-position:85% center}
 .cinema-shot-1 .cinema-vignette,.cinema-shot-2 .cinema-vignette,.cinema-shot-3 .cinema-vignette,.cinema-vignette{background:linear-gradient(0deg,#0b0d0a 0%,#0b0d0a 44%,transparent 61%);z-index:-1}
 .cinema-copy,.cinema-shot-3 .cinema-copy{width:100%;flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;padding:13px 0}
 .cinema-kicker{font-size:10px;letter-spacing:.07em;margin-bottom:8px;gap:8px}
 .cinema-lines h1{font-size:clamp(32px,8.5vw,44px);line-height:1.05;margin-bottom:10px}
 .cinema-description{font-size:13px;line-height:1.5;margin:0 0 13px}
 .cinema-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 .cinema-actions .btn{font-size:11px;padding:9px 5px;min-height:42px}
 .cinema-controls{left:20px;right:20px;grid-template-columns:auto minmax(0,1fr);gap:12px;padding:12px 0 16px}
 .cinema-tabs{gap:9px}
 .cinema-tabs button{font-size:10px;white-space:nowrap}
 .cinema-pagination>span{font-size:24px}.cinema-pagination small{font-size:9px}
 .cinema-skip{display:none}
}
@media(max-width:370px){.cinema-stage{padding-inline:16px}.cinema-art,.cinema-shot-3 .cinema-art{margin-inline:-16px;height:42%}.cinema-controls{left:16px;right:16px}.cinema-tabs{gap:6px}.cinema-tabs button{font-size:9px}}
@media(prefers-reduced-motion:reduce){.cinema-art img{transform:none!important}.cinema-timeline::after{transition:none}}
</style>

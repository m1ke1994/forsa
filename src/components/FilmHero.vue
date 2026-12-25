<script setup>
import {ref,computed,onMounted,onUnmounted,inject} from 'vue'
import {img} from '../data'
const book=inject('book'),root=ref(null),screen=ref(null),progress=ref(0)
const scenes=[
 {label:'ФК ФОРСА · МОСКВА',title:'До первого',accent:'свистка.',desc:'Момент, когда весь мир замирает. А твоя команда делает первый шаг.',photo:'tunnel.webp',name:'Тоннель'},
 {label:'СТАДИОН · МОМЕНТ НАСТУПИЛ',title:'Весь мир',accent:'на поле.',desc:'Одна игра. Бесконечное число возможностей. Почувствуй энергию футбола.',photo:'stadium.webp',name:'Стадион'},
 {label:'ОДНА КОМАНДА · ОДНА ЦЕЛЬ',title:'Наша',accent:'команда.',desc:'Одиннадцать позиций. Одна цель. Вместе — Форса.',photo:'team-xi.webp',name:'Команда'}
]
const current=ref(0),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,active=computed(()=>scenes[current.value]);let raf=0
function measure(){raf=0;if(!root.value||reduced)return;const rect=root.value.getBoundingClientRect(),travel=Math.max(1,root.value.offsetHeight-screen.value.offsetHeight);progress.value=Math.min(1,Math.max(0,(-rect.top+parseFloat(getComputedStyle(screen.value).top||0))/travel));current.value=Math.min(2,Math.floor(progress.value*3))}
function queue(){if(!raf)raf=requestAnimationFrame(measure)}
function choose(i){current.value=i;if(reduced)return;const travel=root.value.offsetHeight-screen.value.offsetHeight;window.scrollTo({top:root.value.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(screen.value).top||0)+travel*(i===0?0:i===1?.5:.95),behavior:'smooth'})}
onMounted(()=>{window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);measure()})
onUnmounted(()=>{window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);cancelAnimationFrame(raf)})
</script>
<template><section ref="root" class="film-journey" :class="{reduced}"><div ref="screen" class="film-screen" :class="{'team-shot':current===2}"><div class="film-art"><Transition name="fade"><img :key="active.photo" :src="img(active.photo)" :alt="active.name+' ФК Форса'" width="1672" height="941" fetchpriority="high"></Transition></div><div class="film-copy"><p class="eyebrow">{{active.label}}</p><h1>{{active.title}}<br><em>{{active.accent}}</em></h1><p>{{active.desc}}</p><div class="actions"><button class="btn gold" @click="book()">На первую тренировку</button><RouterLink class="btn outline" to="/#squad">Выйти на поле →</RouterLink></div></div><div class="film-bottom"><span class="film-count">0{{current+1}} <small>/ 03</small></span><div class="scene-tabs"><button v-for="(s,i) in scenes" :key="s.name" :class="{active:i===current}" :aria-pressed="i===current" @click="choose(i)"><img :src="img(s.photo)" alt="" width="58" height="32"><span>{{s.name}}</span></button></div><span class="scroll-hint">Прокрутите для продолжения ↓</span></div></div></section></template>

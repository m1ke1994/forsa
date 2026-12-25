<script setup>
import {ref,computed} from 'vue'
import {portrait,labels,gkLabels} from '../data'
const props=defineProps({player:Object})
const emit=defineEmits(['profile'])
const flipped=ref(false),tilt=ref('')
const indices=computed(()=>props.player.group==='gk'?[0,1,3]:[0,1,2])
function move(e){if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();tilt.value='rotateX('+((.5-(e.clientY-r.top)/r.height)*9)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*12)+'deg)'}
</script>
<template><article class="card-item"><div class="card-perspective" @pointermove="move" @pointerleave="tilt=''"><button class="collect-card" :class="{flipped}" :aria-label="'Перевернуть карточку: '+player.name" :aria-pressed="flipped" :style="{transform:tilt}" @click="flipped=!flipped"><div class="card-face card-front" :aria-hidden="flipped"><img class="player-portrait" :src="portrait(player)" :alt="player.name" loading="lazy" decoding="async" width="512" height="512"><div class="card-rating">{{player.rating}}<small>{{player.position}} · {{player.num}}</small></div><img class="card-crest" src="/images/crest.webp" alt="" width="34" height="42"><div class="card-info"><span>{{player.bench?'FORSA · ЗАПАС':'FORSA XI'}}</span><strong>{{player.name}}</strong><div class="card-stats"><div v-for="i in indices" :key="i">{{(player.group==='gk'?gkLabels:labels)[i]}}<b>{{player.stats[i]}}</b></div></div></div></div><div class="card-face card-back" :aria-hidden="!flipped"><img src="/images/crest.webp" alt="" width="54" height="66"><span class="eyebrow">{{player.role}}</span><strong>{{player.num}} · {{player.name}}</strong><p>{{player.desc}}</p><small>Нажмите, чтобы вернуться</small></div></button></div><button class="text-btn" @click="emit('profile',player)">Характеристики ↗</button></article></template>

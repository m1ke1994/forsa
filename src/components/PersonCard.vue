<script setup>
import {ref} from 'vue'
import {img} from '../data'
defineProps({person:Object,kind:String})
defineEmits(['profile'])
const flipped=ref(false)
</script>
<template><article class="card-item"><div class="card-perspective"><button class="collect-card person-card" :class="{flipped}" :aria-label="'Перевернуть карточку: '+person.name" :aria-pressed="flipped" @click="flipped=!flipped"><div class="card-face card-front" :aria-hidden="flipped"><img v-if="person.img" class="person-portrait" :src="img(person.img)" :alt="person.name" width="400" height="550" loading="lazy" decoding="async"><div v-else class="monogram">{{person.name.split(' ').map(s=>s[0]).join('')}}</div><img class="card-crest" src="/images/crest.webp" alt="" width="34" height="42"><span class="card-role">{{person.role||'Воспитанник'}}</span><div class="card-info"><span>{{kind==='coach'?'FORSA STAFF':'FORSA ACADEMY'}}</span><strong>{{person.name}}</strong><p>{{person.short||person.status}}</p></div></div><div class="card-face card-back" :aria-hidden="!flipped"><img src="/images/crest.webp" alt="" width="54" height="66"><strong>{{person.name}}</strong><p>{{person.desc}}</p><small>Нажмите, чтобы вернуться</small></div></button></div><button class="text-btn" @click="$emit('profile',person)">Подробнее →</button></article></template>

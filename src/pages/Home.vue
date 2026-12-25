<script setup>
import {inject} from 'vue'
import FilmHero from '../components/FilmHero.vue'
import SectionTitle from '../components/SectionTitle.vue'
const book=inject('book')
const links=[
 {to:'/team',text:'Наша команда',desc:'11 на поле. 5 готовы выйти.',image:'team-xi.webp'},
 {to:'/academy',text:'Академия',desc:'Первый шаг к большому футболу.',image:'gallery3.webp'},
 {to:'/coaches',text:'Тренерский штаб',desc:'За каждой победой — сильный штаб.',image:'coach1.webp'},
 {to:'/matches',text:'Матчи и архив',desc:'История игры, сезон за сезоном.',image:'stadium.webp'}
]
</script>
<template><FilmHero/><section class="section"><SectionTitle eyebrow="ФУТБОЛЬНЫЙ КЛУБ" title="Больше," accent="чем игра." description="Футбольная академия для детей и подростков."/><div class="home-grid"><RouterLink v-for="link in links" :key="link.to" :to="link.to" class="feature"><img :src="'/images/'+link.image" :alt="link.text" loading="lazy" decoding="async"><div><h3>{{link.text}}</h3><p>{{link.desc}}</p><span>Открыть →</span></div></RouterLink></div></section><section class="home-band section"><div><p class="eyebrow">63 ПЛОЩАДКИ · МОСКВА</p><h2>Твоя игра <em>начинается здесь.</em></h2></div><div class="actions"><RouterLink class="btn outline" to="/locations">Найти площадку</RouterLink><button class="btn gold" @click="book()">Записаться</button></div></section></template>

<script setup>
import {ref,computed} from 'vue'
import DialogBox from '../components/DialogBox.vue'
const photos=[['gallery1.webp','Командная игра'],['gallery2.webp','В борьбе за мяч'],['gallery3.webp','Эмоции матча']]
const index=ref(-1),selected=computed(()=>photos[index.value])
function step(n){index.value=(index.value+n+photos.length)%photos.length}
</script>
<template><section class="section page-intro"><div class="page-heading"><p class="eyebrow">КЛУБ В КАДРЕ</p><h1>Футбол <em>в кадре.</em></h1><p>Фотографии с официального сайта клуба.</p></div><div class="gallery-grid"><button v-for="([photo,title],i) in photos" :key="photo" class="gallery-card" @click="index=i"><img :src="'/images/'+photo" :alt="title" width="1000" height="667" loading="lazy"><span>{{title}} ↗</span></button></div><div class="actions"><a class="btn outline" href="https://fcforsa.ru/gallery">Вся галерея ↗</a><a class="text-btn" href="https://fcforsa.ru/news">Новости клуба ↗</a></div></section><DialogBox v-if="selected" :label="selected[1]" @close="index=-1" @prev="step(-1)" @next="step(1)"><div class="lightbox"><img :src="'/images/'+selected[0]" :alt="selected[1]" width="1000" height="667"><div class="profile-controls"><button class="arrow" @click="step(-1)">←</button><span>{{selected[1]}} · {{index+1}} / {{photos.length}}</span><button class="arrow" @click="step(1)">→</button></div></div></DialogBox></template>

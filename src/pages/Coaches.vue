<script setup>
import {inject} from 'vue'
import {staff} from '../data'
import CardRail from '../components/CardRail.vue'
import PersonCard from '../components/PersonCard.vue'
const profile=inject('profile')
</script>
<template><section class="section page-intro"><div class="page-heading"><p class="eyebrow">ТРЕНЕРСКИЙ ШТАБ</p><h1>Сила <em>штаба.</em></h1><p>Наставники «Форсы» помогают игрокам раскрывать потенциал, понимать игру и становиться командой.</p></div><div class="staff-banner"><img src="/images/crest.webp" alt="" width="50" height="60"><h3>Опыт. Характер. Команда.</h3><b>{{staff.length}} <small>наставников</small></b></div><CardRail :items="staff" label="Тренерский состав" v-slot="{item}"><PersonCard :person="item" kind="coach" @profile="p=>profile(p,staff)"/></CardRail><p class="muted note">Фотографии пока доступны для трёх наставников. Для остальных используются именные карточки.</p><a class="text-btn" href="https://fcforsa.ru/klub/rukovodstvo">Все профили тренеров ↗</a></section></template>

<script setup>
import {ref,computed,inject,watch} from 'vue'
import {branches} from '../data'
const query=ref(''),metro=ref(''),limit=ref(8),book=inject('book')
const stations=[...new Set(branches.map(b=>b[1]))].sort((a,b)=>a.localeCompare(b,'ru'))
const norm=s=>s.toLowerCase().replaceAll('ё','е')
const filtered=computed(()=>branches.filter(b=>(!metro.value||b[1]===metro.value)&&norm(b.join(' ')).includes(norm(query.value))))
watch([query,metro],()=>limit.value=8)
</script>
<template><section class="section page-intro"><div class="page-heading"><p class="eyebrow">ФИЛИАЛЫ · МОСКВА</p><h1>Твоё поле <em>рядом.</em></h1><p>Выберите удобную площадку, чтобы записаться и уточнить время тренировки. Данные основаны на каталоге клуба.</p></div><div class="search-panel"><label>Адрес или станция метро<input v-model="query" type="search" placeholder="Например, Пролетарская"></label><label>Метро<select v-model="metro"><option value="">Все станции</option><option v-for="station in stations" :key="station">{{station}}</option></select></label></div><p class="muted">Найдено: {{filtered.length}} из {{branches.length}}</p><div class="branch-grid"><article v-for="branch in filtered.slice(0,limit)" :key="branch[0]" class="panel"><span class="eyebrow">М. {{branch[1]}}</span><h3>{{branch[0]}}</h3><details><summary>Время занятий</summary><p>{{branch[2]}}</p></details><button class="btn gold" @click="book(branch[0])">Записаться</button></article></div><button v-if="limit<filtered.length" class="btn outline load-more" @click="limit+=8">Показать ещё</button><a class="text-btn" href="https://fcforsa.ru/contacts">Карта и расписание ↗</a></section></template>

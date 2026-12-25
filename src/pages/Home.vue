<script setup>
import {inject} from 'vue'
import FilmHero from '../components/FilmHero.vue'
import SectionTitle from '../components/SectionTitle.vue'
import Walkout from '../components/Walkout.vue'
import AlumniShowcase from '../components/AlumniShowcase.vue'
import ReviewsShowcase from '../components/ReviewsShowcase.vue'
import {branches,staff} from '../data'
const book=inject('book'),profile=inject('profile')
const programs=[['3–5','Первые шаги','Координация и игры с мячом.'],['6–9','Школа игры','Техника, пас и взаимодействие.'],['10–16','Игровое мышление','Тактика, решения и командные матчи.']]
const gallery=[['gallery1.webp','Командная игра'],['gallery2.webp','В борьбе за мяч'],['gallery3.webp','Эмоции матча']]
</script>
<template>
  <FilmHero/>
  <div class="home-overview">
    <nav class="overview-nav" aria-label="Разделы главной страницы">
      <a href="#academy">Академия</a><a href="#squad">Команда</a><a href="#coaches">Тренеры</a><a href="#alumni">Воспитанники</a><a href="#matches">Матчи</a><a href="#seasons">Сезоны</a><a href="#locations">Филиалы</a><a href="#media">Медиа</a><a href="#reviews">Отзывы</a><a href="#parents">Родителям</a>
    </nav>
    <section id="academy" class="section overview-section academy-overview">
      <SectionTitle title="Академия" description="Тренировки для детей от 3 до 16 лет в Москве."/>
      <div class="split-feature">
        <div><h3>Футбол с детства</h3><p>Развиваем технику, командное мышление и любовь к игре.</p><div class="figures"><div><b>{{branches.length}}</b><span>площадки</span></div><div><b>3–16</b><span>лет</span></div><div><b>8–14</b><span>детей в группе</span></div></div><div class="actions"><RouterLink to="/academy" class="btn outline">Об академии →</RouterLink><button class="btn gold" @click="book()">Попробовать футбол</button></div></div>
        <img class="full-photo" src="/images/gallery3.webp" alt="Тренировка ФК Форса" width="1000" height="667" loading="lazy" decoding="async">
      </div>
      <div class="program-grid overview-programs"><article v-for="[age,title,desc] in programs" :key="age" class="panel"><span class="eyebrow">{{age}} ЛЕТ</span><h3>{{title}}</h3><p>{{desc}}</p><button class="text-btn" @click="book('',age)">Выбрать группу →</button></article></div>
    </section>
    <Walkout/>
    <div class="section overview-arena-end"><p class="muted note">Игроки и рейтинги — демонстрационная концепция. Тренеры — из каталога клуба.</p><RouterLink to="/team" class="text-btn">Страница команды →</RouterLink></div>
    <section id="coaches" class="section overview-section">
      <SectionTitle title="Тренерский штаб" description="Наставники, которые помогают каждому игроку расти."/>
      <div class="overview-staff"><button v-for="person in staff.slice(0,3)" :key="person.name" class="staff-preview" @click="profile(person,staff)"><img :src="'/images/'+person.img" :alt="person.name" width="400" height="550" loading="lazy"><div><span class="eyebrow">{{person.role}}</span><h3>{{person.name}}</h3><p>{{person.short}}</p></div></button></div>
      <RouterLink class="text-btn" to="/coaches">Весь тренерский штаб →</RouterLink>
    </section>
    <section id="alumni" class="section overview-section">
      <SectionTitle title="Воспитанники клуба"/>
      <AlumniShowcase/><RouterLink to="/academy" class="text-btn">Больше об академии →</RouterLink>
    </section>
    <section id="matches" class="section overview-section">
      <SectionTitle title="Матчи и события" description="Встречи, сборы и жизнь клуба."/>
      <div class="overview-events"><article class="panel match-preview"><div class="match-preview-teams"><img src="/images/crest.webp" alt="Форса" width="54" height="66"><b>Форса</b><span>VS</span><strong>Динамо</strong><span class="opponent-mark">Д</span></div><h3>Матч в архиве</h3><p>23.12.2025 · результат не опубликован</p><RouterLink to="/matches" class="text-btn">Архив матчей →</RouterLink></article><article class="panel event-preview"><img src="/images/stadium.webp" alt="Футбольная арена" width="1672" height="941" loading="lazy"><div><h3>Футбольные сборы</h3><p>Тренировки, матчи и время с командой. Даты уточняйте в клубе.</p><a class="text-btn" href="https://fcforsa.ru/sbory">Программа сборов →</a></div></article></div>
    </section>
    <section id="seasons" class="section overview-section">
      <SectionTitle title="Сезоны"/>
      <div class="season-overview"><RouterLink class="season-link" to="/seasons"><img src="/images/stadium.webp" alt="" width="1672" height="941" loading="lazy"><div><span class="eyebrow">СЕЗОН</span><h3>2026 / 27</h3><p>Расписание уточняется →</p></div></RouterLink><RouterLink class="season-link" to="/seasons"><img src="/images/tunnel.webp" alt="" width="1672" height="941" loading="lazy"><div><span class="eyebrow">АРХИВ</span><h3>2025 / 26</h3><p>История встреч →</p></div></RouterLink></div>
    </section>
    <section id="locations" class="section overview-section">
      <SectionTitle title="Филиалы в Москве" description="Найдите удобную площадку рядом с домом."/>
      <div class="branch-grid"><article class="panel" v-for="branch in branches.slice(0,3)" :key="branch[0]"><span class="eyebrow">М. {{branch[1]}}</span><h3>{{branch[0]}}</h3><button class="text-btn" @click="book(branch[0])">Записаться →</button></article></div><RouterLink to="/locations" class="text-btn">Все {{branches.length}} площадки →</RouterLink>
    </section>
    <section id="media" class="section overview-section">
      <SectionTitle title="Фотогалерея"/>
      <div class="gallery-grid"><RouterLink v-for="[photo,title] in gallery" :key="photo" class="gallery-card" to="/media"><img :src="'/images/'+photo" :alt="title" width="1000" height="667" loading="lazy"><span>{{title}} →</span></RouterLink></div><RouterLink to="/media" class="text-btn">Вся галерея →</RouterLink>
    </section>
    <section id="reviews" class="section overview-section"><SectionTitle title="Отзывы родителей" description="Что семьи рассказывают о тренировках и жизни клуба."/><ReviewsShowcase/></section>
    <section id="parents" class="section overview-section"><SectionTitle title="Родителям"/><details class="faq"><summary>С какого возраста можно заниматься?</summary><p>Группы для детей от 3 до 16 лет.</p></details><details class="faq"><summary>Сколько стоит пробная тренировка?</summary><p>Первая тренировка бесплатна. Стоимость дальнейших занятий уточняйте в клубе.</p></details><details class="faq"><summary>Что взять с собой?</summary><p>Удобная спортивная одежда, обувь и вода.</p></details><RouterLink to="/academy" class="text-btn">Все вопросы →</RouterLink></section>
    <section class="section home-band overview-section"><SectionTitle title="Первая тренировка" description="Выберите удобную площадку и присоединяйтесь к команде."/><div class="actions"><RouterLink class="btn outline" to="/locations">Найти площадку</RouterLink><button class="btn gold" @click="book()">Записаться</button></div></section>
  </div>
</template>

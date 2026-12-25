<script setup>
import {reviews,reviewsSource} from '../reviews'
import ShowcaseGrid from './ShowcaseGrid.vue'
const initials=name=>name==='PM'?'PM':name.split(/\s+/).slice(0,2).map(p=>p[0]).join('').toUpperCase()
</script>
<template>
 <div class="reviews-showcase">
  <ShowcaseGrid :items="reviews" label="Отзывы родителей" variant="reviews" v-slot="{item}">
   <article class="review-card">
    <div class="review-top"><span class="quote-mark" aria-hidden="true">“</span><h3>{{item.title}}</h3></div>
    <p>{{item.text}}</p>
    <div class="review-author"><span class="review-avatar" aria-hidden="true">{{initials(item.name)}}</span><div><strong>{{item.name}}</strong><small>Отзыв родителя</small></div></div>
   </article>
  </ShowcaseGrid>
  <div class="review-source"><p>Краткие пересказы отзывов, опубликованных клубом.</p><a :href="reviewsSource" class="text-btn" target="_blank" rel="noopener">Читать оригиналы →</a></div>
 </div>
</template>
<style scoped>
.review-card{display:flex;flex-direction:column;flex:1;border:1px solid var(--line);border-radius:8px;padding:clamp(19px,2.2vw,28px);background:linear-gradient(145deg,#24271e,#171b16 68%);min-height:236px}
.review-top{display:flex;flex-direction:column;gap:0;align-items:flex-start}
.quote-mark{font:400 56px/.72 Georgia,serif;color:var(--gold);height:34px;margin-bottom:9px;opacity:.85}
.review-card h3{font-size:clamp(17px,1.5vw,21px);line-height:1.26;letter-spacing:-.02em;margin:0 0 12px}
.review-card>p{font-size:14px;line-height:1.65;color:#c3c4b8;margin:0 0 24px}
.review-author{margin-top:auto;display:flex;align-items:center;gap:11px;padding-top:16px;border-top:1px solid var(--line)}
.review-avatar{display:grid;place-items:center;flex:0 0 39px;height:39px;border:1px solid #d8bf8d50;border-radius:50%;background:#c9ab6e14;color:var(--gold);font-size:12px;letter-spacing:.04em}
.review-author strong{display:block;font-size:13px;font-weight:600;line-height:1.35}
.review-author small{display:block;font-size:11px;color:var(--muted);margin-top:3px}
.review-source{text-align:center;margin-top:23px}
.review-source p{font-size:12px;line-height:1.5;margin:0 0 3px}
@media(max-width:650px){.review-card{min-height:245px}.review-card>p{font-size:14px}}
</style>

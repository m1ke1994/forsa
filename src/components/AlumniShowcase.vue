<script setup>
import {inject} from 'vue'
import {alumni} from '../data'
import ShowcaseGrid from './ShowcaseGrid.vue'
import PersonCard from './PersonCard.vue'
const profile=inject('profile')
</script>
<template>
 <div class="alumni-showcase">
  <ShowcaseGrid :items="alumni" label="Воспитанники клуба" v-slot="{item}">
   <PersonCard :person="item" kind="alumni" @profile="p=>profile(p,alumni)"/>
  </ShowcaseGrid>
 </div>
</template>
<style scoped>
.alumni-showcase :deep(.card-item){height:100%;align-items:stretch}
.alumni-showcase :deep(.card-item>.text-btn){margin:12px auto 0}
.alumni-showcase :deep(.collect-card){aspect-ratio:.74}
.alumni-showcase :deep(.card-face){border-radius:8px;background:radial-gradient(ellipse at 50% 20%,#393527,#171b15 70%);box-shadow:inset 0 0 0 4px #d8bf8d09}
.alumni-showcase :deep(.person-portrait){top:9%;height:62%;width:82%;left:9%;object-fit:contain;object-position:center;mask-image:none;-webkit-mask-image:none}
.alumni-showcase :deep(.card-role){top:4%;left:6%;font-size:10px}
.alumni-showcase :deep(.card-crest){top:4%;right:5%;width:24px;height:30px}
.alumni-showcase :deep(.person-card .card-info){height:29%;min-height:0;background:#111510;padding:10px 9px;justify-content:center;border-top:1px solid #d8bf8d22;gap:4px}
.alumni-showcase :deep(.card-info>span){font-size:9px;margin:0}
.alumni-showcase :deep(.card-info strong){font-size:clamp(14px,1.6vw,20px);line-height:1.15;min-height:2.3em;display:grid;align-content:center}
.alumni-showcase :deep(.card-info p){font-size:11px;line-height:1.3;min-height:2.6em;display:grid;align-content:center;margin:0}
@media(max-width:650px){
 .alumni-showcase :deep(.card-info strong){font-size:19px}
 .alumni-showcase :deep(.card-info p){font-size:12px}
}
</style>

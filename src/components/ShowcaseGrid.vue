<script setup>
import {ref,onMounted,onUnmounted} from 'vue'
const props=defineProps({items:{type:Array,required:true},label:{type:String,required:true},variant:{type:String,default:'portraits'}})
const track=ref(null),index=ref(0)
let observer
function update(){
 const el=track.value
 if(!el)return
 const cards=[...el.children]
 index.value=cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-el.scrollLeft)<Math.abs(cards[best].offsetLeft-el.scrollLeft)?i:best,0)
}
function go(i){
 const el=track.value
 if(!el)return
 const next=Math.max(0,Math.min(props.items.length-1,i))
 el.scrollTo({left:el.children[next].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
onMounted(()=>{observer=new ResizeObserver(update);observer.observe(track.value);update()})
onUnmounted(()=>observer?.disconnect())
</script>
<template>
 <div class="showcase" :class="'showcase-'+variant">
  <div ref="track" class="showcase-track" :aria-label="label" role="region" tabindex="0" @scroll.passive="update" @keydown.left.self.prevent="go(index-1)" @keydown.right.self.prevent="go(index+1)">
   <div v-for="(item,i) in items" :key="item.name||i" class="showcase-item"><slot :item="item" :index="i"/></div>
  </div>
  <div class="showcase-navigation">
   <button class="arrow" :disabled="index===0" :aria-label="'Предыдущая карточка — '+label" @click="go(index-1)">←</button>
   <div class="showcase-dots" :aria-label="'Карточка '+(index+1)+' из '+items.length">
    <button v-for="(_,i) in items" :key="i" :class="{active:i===index}" :aria-label="'Карточка '+(i+1)" :aria-current="i===index?'true':undefined" @click="go(i)"></button>
   </div>
   <button class="arrow" :disabled="index===items.length-1" :aria-label="'Следующая карточка — '+label" @click="go(index+1)">→</button>
  </div>
 </div>
</template>
<style scoped>
.showcase{width:100%;margin-inline:auto}
.showcase-portraits{max-width:930px}
.showcase-track{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2.1vw,28px);position:relative;align-items:stretch}
.showcase-reviews .showcase-track{grid-auto-rows:1fr}
.showcase-item{min-width:0;display:flex;flex-direction:column}
.showcase-navigation{display:none}
@media(min-width:651px) and (max-width:900px){.showcase-reviews .showcase-track{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:650px){
 .showcase{max-width:440px}
 .showcase-portraits{max-width:300px}
 .showcase-track{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:100%;gap:16px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;touch-action:pan-x pan-y;padding-block:4px 8px}
 .showcase-track::-webkit-scrollbar{display:none}
 .showcase-item{scroll-snap-align:start}
 .showcase-navigation{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:12px}
 .showcase-dots{display:flex;align-items:center;justify-content:center;gap:3px}
 .showcase-dots button{display:grid;place-items:center;width:22px;height:32px;background:none;border:0;padding:0}
 .showcase-dots button:before{content:'';height:5px;width:5px;border-radius:10px;background:#a49c8570;transition:width .3s,background .3s}
 .showcase-dots button.active:before{width:16px;background:var(--gold)}
}
</style>

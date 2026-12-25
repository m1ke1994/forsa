<script setup>
import {ref,onMounted,onUnmounted,nextTick,watch} from 'vue'
const props=defineProps({items:Array,label:String,compact:Boolean,wheelEnabled:{type:Boolean,default:true}})
const rail=ref(null),prevDisabled=ref(true),nextDisabled=ref(false)
let observer
function update(){const e=rail.value;if(!e)return;prevDisabled.value=e.scrollLeft<2;nextDisabled.value=e.scrollLeft+e.clientWidth>=e.scrollWidth-3}
function move(dir){const e=rail.value;if(!e)return;const first=e.firstElementChild; e.scrollBy({left:dir*((first?.getBoundingClientRect().width||220)+16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function wheel(e){const el=rail.value;if(!props.wheelEnabled||!el||Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.ctrlKey||!e.deltaY)return;if((e.deltaY>0&&!nextDisabled.value)||(e.deltaY<0&&!prevDisabled.value)){e.preventDefault();el.scrollLeft+=e.deltaY*(e.deltaMode===1?20:1)}}
onMounted(()=>{observer=new ResizeObserver(update);observer.observe(rail.value);rail.value.addEventListener('wheel',wheel,{passive:false});update()})
onUnmounted(()=>{observer?.disconnect();rail.value?.removeEventListener('wheel',wheel)})
watch(()=>props.items,async()=>{await nextTick();if(rail.value)rail.value.scrollLeft=0;update()})
</script>
<template><div class="rail-controls"><span>{{ label }} · {{items.length}}</span><div class="rail-buttons"><button class="arrow" :disabled="prevDisabled" aria-label="Предыдущие карточки" @click="move(-1)">←</button><button class="arrow" :disabled="nextDisabled" aria-label="Следующие карточки" @click="move(1)">→</button></div></div><div ref="rail" class="card-rail" :class="{compact}" tabindex="0" :aria-label="label" @scroll.passive="update" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)"><div v-for="(item,i) in items" :key="item.name||item.id||i" class="rail-item"><slot :item="item" :index="i"/></div></div></template>

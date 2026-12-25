<script setup>
import {ref,onMounted,onBeforeUnmount} from 'vue'
const props=defineProps({label:String})
const emit=defineEmits(['close','prev','next'])
const dialog=ref(null)
let start=null
function touchStart(e){const t=e.touches[0];start={x:t.clientX,y:t.clientY}}
function touchEnd(e){if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.x,y=t.clientY-start.y;start=null;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)emit(x<0?'next':'prev')}
onMounted(()=>{dialog.value.showModal();document.body.classList.add('modal-open')})
onBeforeUnmount(()=>{document.body.classList.remove('modal-open')})
</script>
<template><dialog ref="dialog" :aria-label="label" class="dialog" @cancel.prevent="$emit('close')" @click.self="$emit('close')" @keydown.left.prevent="$emit('prev')" @keydown.right.prevent="$emit('next')"><div class="dialog-inner" @touchstart.passive="touchStart" @touchend.passive="touchEnd"><button class="dialog-close" aria-label="Закрыть" @click="$emit('close')">×</button><slot/></div></dialog></template>

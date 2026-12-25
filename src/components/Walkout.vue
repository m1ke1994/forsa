<script setup>
import {ref,computed,onMounted,onUnmounted,inject,watch,nextTick} from 'vue'
import {characters,reserves,staff,formations,portrait} from '../data'
import CardRail from './CardRail.vue'

// Every member has a stable, pre-rendered destination in the arena.
const sequence=[
  ...characters.map(person=>({person,group:'field'})),
  ...reserves.map(person=>({person,group:'bench'})),
  ...staff.map(person=>({person,group:'staff'}))
]
defineProps({headingTag:{type:String,default:'h2'}})
const TOTAL=sequence.length,FIELD=characters.length,BENCH=reserves.length
const open=inject('profile'),root=ref(null),stage=ref(null),pitch=ref(null)
const form=ref('433'),progress=ref(0),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const geometry=ref({startX:0,startY:0,targetX:0,targetY:0,scale:.32,ready:false})
let raf=0,lastIndex=-1,resizeObserver
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>n*n*(3-2*n)
const phase=computed(()=>Math.min(TOTAL,progress.value*TOTAL))
const count=computed(()=>Math.min(TOTAL,Math.floor(phase.value+1e-7)))
const index=computed(()=>Math.min(TOTAL-1,count.value))
const t=computed(()=>phase.value-index.value)
const done=computed(()=>count.value===TOTAL)
const current=computed(()=>sequence[index.value])
const member=computed(()=>current.value.person)
const fly=computed(()=>ease(clamp((t.value-.57)/.43)))
const entry=computed(()=>ease(clamp(t.value/.24)))
const landed=i=>i<count.value
const groupLabel=computed(()=>({field:'Стартовый состав',bench:'Запасные',staff:'Тренерский штаб'})[current.value.group])
const groups=[{name:'Старт',offset:0,size:FIELD},{name:'Запас',offset:FIELD,size:BENCH},{name:'Штаб',offset:FIELD+BENCH,size:staff.length}]
const monogram=p=>p.name.split(' ').map(s=>s[0]).join('')
function focusDestination(target){
  const rail=target.closest('.card-rail')
  if(!rail)return
  const rr=rail.getBoundingClientRect(),tr=target.getBoundingClientRect()
  if(tr.left<rr.left||tr.right>rr.right){
    rail.scrollLeft+=tr.left-rr.left-(rr.width-tr.width)/2
  }
}
function measure(){
  raf=0
  if(!root.value||!stage.value||!pitch.value)return
  const r=root.value.getBoundingClientRect(),sr=stage.value.getBoundingClientRect(),top=parseFloat(getComputedStyle(stage.value).top)||0
  if(!reduced){
    const travel=Math.max(1,root.value.offsetHeight-stage.value.offsetHeight)
    const distance=top-r.top
    // CSS heights and scroll positions may round to different subpixels.
    progress.value=distance<=2?0:distance>=travel-3?1:clamp(distance/travel)
  }
  if(r.top>innerHeight+100){lastIndex=-1;return}
  if(done.value){lastIndex=-1;return}
  const target=stage.value.querySelector('[data-walk-index="'+index.value+'"]')
  if(!target)return
  if(lastIndex!==index.value||fly.value>.05){focusDestination(target);lastIndex=index.value}
  const pr=pitch.value.getBoundingClientRect(),tr=target.getBoundingClientRect()
  const w=Math.min(innerWidth<651?160:240,Math.max(innerWidth<651?105:130,innerWidth*(innerWidth<651?.37:.21)))
  geometry.value={startX:pr.left+pr.width/2-sr.left,startY:pr.top+pr.height*.45-sr.top,targetX:tr.left+tr.width/2-sr.left,targetY:tr.top+tr.height/2-sr.top,scale:Math.min(tr.width/w,tr.height/(w/.82)),ready:true}
}
function queue(){if(!raf)raf=requestAnimationFrame(measure)}
function go(p,instant=false){
  if(reduced){progress.value=p;nextTick(queue);return}
  const top=window.scrollY+root.value.getBoundingClientRect().top-(parseFloat(getComputedStyle(stage.value).top)||0)
  window.scrollTo({top:top+p*(root.value.offsetHeight-stage.value.offsetHeight),behavior:instant?'instant':'smooth'})
  if(instant)measure()
}
function groupSkip(group){go((group.offset+.32)/TOTAL,true)}
function replay(){
  stage.value.querySelectorAll('.card-rail').forEach(el=>{el.scrollLeft=0})
  lastIndex=-1;go(0,true)
}
const activeStyle=computed(()=>{
  const g=geometry.value,f=fly.value,e=entry.value,side=index.value%2?1:-1
  const scale=(.68+.32*e)*(1-f)+g.scale*f
  return {left:(g.startX+(g.targetX-g.startX)*f)+'px',top:(g.startY+(g.targetY-g.startY)*f)+'px',
  transform:'translate(-50%,-50%) perspective(1000px) rotateY('+(side*62*(1-e)+side*Math.sin(f*Math.PI)*18)+'deg) rotateX('+(-12*(1-e))+'deg) scale('+scale+')',
  opacity:Math.min(1,e*1.7)*(1-clamp((f-.93)/.07)),'--shine':String(.95-.55*f)}
})
watch(form,()=>nextTick(queue))
onMounted(()=>{
  if(reduced)progress.value=1
  window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue)
  resizeObserver=new ResizeObserver(queue);resizeObserver.observe(stage.value)
  measure()
})
onUnmounted(()=>{resizeObserver?.disconnect();window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);cancelAnimationFrame(raf)})
</script>
<template>
  <section id="squad" ref="root" class="walkout" :class="{reduced}" :style="{'--members':TOTAL}">
    <div ref="stage" class="walkout-stage" @scroll.capture.passive="queue">
      <div class="walkout-head">
        <div><p class="eyebrow">СОСТАВ ФК ФОРСА</p><component :is="headingTag">Наша <em>команда.</em></component></div>
        <div class="formation"><button v-for="key in ['433','442','352']" :key="key" :class="{active:form===key}" :aria-pressed="form===key" @click="form=key">{{key.split('').join('-')}}</button></div>
      </div>
      <div class="walkout-body">
        <aside>
          <p class="eyebrow">{{done?'СОСТАВ ГОТОВ':groupLabel}}</p>
          <div class="walk-count"><b>{{count}}</b> / {{TOTAL}}</div>
          <div class="walk-progress"><i :style="{width:count/TOTAL*100+'%'}"></i></div>
          <p class="walk-name">{{done?'Команда готова':t<.015?'Выход команды':member.name}}</p>
          <small>{{done?'Откройте любой профиль.':'Прокручивайте, чтобы заполнить состав.'}}</small>
          <div class="walk-numbers walk-groups">
            <button v-for="group in groups" :key="group.name" :class="{active:!done&&index>=group.offset&&index<group.offset+group.size,complete:count>=group.offset+group.size}" @click="groupSkip(group)" :aria-label="'К этапу: '+group.name">{{group.name}} <b>{{Math.max(0,Math.min(group.size,count-group.offset))}}/{{group.size}}</b></button>
          </div>
          <button class="btn outline skip" @click="done?replay():go(1,true)">{{done?'Повторить выход':'Показать весь состав'}}</button>
        </aside>
        <div ref="pitch" class="pitch">
          <div class="pitch-lines"><div class="pitch-center"></div><div class="penalty top"></div><div class="penalty bottom"></div></div>
          <button v-for="(p,i) in characters" :key="p.num" class="field-player" :class="{landed:landed(i),empty:!landed(i),target:index===i&&!done}" :data-walk-index="i" :style="{left:formations[form][i][0]+'%',top:'clamp(var(--half-card), '+formations[form][i][1]+'%, calc(100% - var(--half-card)))'}" :disabled="!landed(i)" :aria-label="landed(i)?'Профиль '+p.name:'Свободная позиция '+p.position" @click="open(p)">
            <template v-if="landed(i)"><img :src="portrait(p)" alt="" width="512" height="512"><span>{{p.rating}}</span><small>{{p.position}} · {{p.num}}</small></template>
            <template v-else><span class="slot-plus">+</span><small>{{p.position}}</small></template>
          </button>
        </div>
      </div>
      <div id="bench" class="dugout">
        <div class="dugout-group">
          <CardRail :items="reserves" label="Запас" compact :wheel-enabled="count>=FIELD+BENCH" v-slot="{item,index:i}">
            <button class="mini-card" :class="{empty:!landed(FIELD+i),landed:landed(FIELD+i),target:index===FIELD+i&&!done}" :data-walk-index="FIELD+i" :disabled="!landed(FIELD+i)" :aria-label="landed(FIELD+i)?'Профиль '+item.name:'Свободная ячейка запаса '+(i+1)" @click="open(item,reserves)">
              <template v-if="landed(FIELD+i)"><img :src="portrait(item)" :alt="item.name" width="512" height="512"><b>{{item.rating}}</b><span>{{item.name}}</span></template>
              <template v-else><span class="slot-plus">+</span><small>{{i+1}}</small></template>
            </button>
          </CardRail>
        </div>
        <div class="dugout-group">
          <CardRail :items="staff" label="Штаб" compact :wheel-enabled="done" v-slot="{item,index:i}">
            <button class="mini-card mini-coach" :class="{empty:!landed(FIELD+BENCH+i),landed:landed(FIELD+BENCH+i),target:index===FIELD+BENCH+i&&!done}" :data-walk-index="FIELD+BENCH+i" :disabled="!landed(FIELD+BENCH+i)" :aria-label="landed(FIELD+BENCH+i)?'Профиль '+item.name:'Свободная ячейка штаба '+(i+1)" @click="open(item,staff)">
              <template v-if="landed(FIELD+BENCH+i)"><img v-if="item.img" :src="portrait(item)" :alt="item.name" width="400" height="550"><div v-else class="mini-monogram">{{monogram(item)}}</div><span>{{item.name}}</span></template>
              <template v-else><span class="slot-plus">+</span><small>{{i+1}}</small></template>
            </button>
          </CardRail>
        </div>
      </div>
      <div class="walk-footer"><span>{{done?'Состав собран':groupLabel}} · {{form.split('').join('-')}}</span><span>Концепт состава</span></div>
      <div v-if="!done&&geometry.ready" :key="index" class="incoming" :class="{'incoming-staff':current.group==='staff'}" :style="activeStyle" aria-hidden="true">
        <img v-if="current.group!=='staff'||member.img" :src="portrait(member)" alt="" :width="current.group==='staff'?400:512" :height="current.group==='staff'?550:512">
        <div v-else class="mini-monogram">{{monogram(member)}}</div>
        <span v-if="member.rating">{{member.rating}} <small>{{member.position}}</small></span><span v-else class="incoming-role">ШТАБ <small>{{member.role}}</small></span>
        <strong>{{member.name}}</strong>
      </div>
    </div>
  </section>
</template>

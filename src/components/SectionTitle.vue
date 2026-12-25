<script setup>
defineProps({eyebrow:String,title:String,accent:String,description:String,level:{type:String,default:'h2'}})
</script>
<template>
  <div class="section-title editorial-title" v-reveal>
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <div class="title-axis">
      <component :is="level">{{ title }}<template v-if="accent"> <em>{{ accent }}</em></template></component>
    </div>
    <p v-if="description" class="section-description">{{ description }}</p>
  </div>
</template>

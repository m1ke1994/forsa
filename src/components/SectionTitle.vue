<script setup>
defineProps({eyebrow:String,title:String,accent:String,description:String})
</script>
<template><div class="section-title"><div><p v-if="eyebrow" class="eyebrow">{{eyebrow}}</p><h2>{{title}} <em>{{accent}}</em></h2></div><p v-if="description" class="section-description">{{description}}</p></div></template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ step?: number }>(), { step: 1 })
const names = ['Préparer','Tester','Constater','Corriger / retester']
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 150" role="img" aria-label="Quatre phases de l'audit">
    <g v-for="(name,i) in names" :key="name" class="fade-in" :opacity="props.step >= 1 ? 1 : 0">
      <rect :x="i*290" y="18" width="252" height="83" rx="5" fill="#e6eef5" stroke="#42658b" stroke-width="2" />
      <text :x="i*290+126" y="69" text-anchor="middle" font-size="25" font-weight="700" fill="#13283f">{{ name }}</text>
      <path v-if="i<3" :d="`M ${i*290+255} 59 H ${i*290+284} m -9 -8 l 9 8 -9 8`" fill="none" stroke="#287c80" stroke-width="3" />
    </g>
  </svg>
</template>

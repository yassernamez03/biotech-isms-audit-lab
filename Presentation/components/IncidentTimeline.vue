<script setup lang="ts">
import { audit } from '../data/audit'
const props = withDefaults(defineProps<{ step?: number }>(), { step: 3 })
const positions = [130, 570, 1010]
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 370" role="img" aria-label="Chronologie de l'exercice fictif INC-01">
    <line x1="130" y1="173" x2="1010" y2="173" stroke="#9fb6cc" stroke-width="4" />
    <g v-for="(item,i) in audit.incident" :key="item.time" class="fade-in" :opacity="props.step >= i+1 ? 1 : 0">
      <circle :cx="positions[i]" cy="173" r="14" :fill="i===0 ? '#b54747' : '#287a58'" />
      <text :x="positions[i]" y="110" text-anchor="middle" font-size="31" font-weight="700" fill="#13283f">{{ item.time }}</text>
      <text :x="positions[i]" y="235" text-anchor="middle" font-size="22" fill="#13283f">{{ item.label }}</text>
    </g>
    <g class="fade-in" :opacity="props.step >= 3 ? 1 : 0">
      <text x="576" y="320" text-anchor="middle" font-size="24" font-weight="700" fill="#42658b">RSSI  →  direction  →  juridique</text>
      <text x="576" y="352" text-anchor="middle" font-size="18" fill="#60758b">Aucune notification externe · exercice fictif</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { audit } from '../data/audit'
const props = withDefaults(defineProps<{ step?: number }>(), { step: 2 })
const left = 95
const width = 940
const bar = width * audit.rtoSeconds / audit.rtoTargetSeconds
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 205" role="img" aria-label="RTO observé 11 secondes sur une échelle de 0 à 120 secondes">
    <text x="95" y="35" font-size="23" font-weight="700" fill="#13283f">Temps de reprise en secondes</text>
    <line :x1="left" y1="150" :x2="left+width" y2="150" stroke="#42658b" stroke-width="2" />
    <g v-for="t in [0,30,60,90,120]" :key="t">
      <line :x1="left+t/120*width" y1="141" :x2="left+t/120*width" y2="159" stroke="#42658b" stroke-width="2" />
      <text :x="left+t/120*width" y="186" text-anchor="middle" font-size="18" fill="#60758b">{{ t }}</text>
    </g>
    <g class="fade-in" :opacity="props.step >= 2 ? 1 : 0">
      <rect :x="left" y="80" :width="bar" height="45" fill="#287a58" />
      <text :x="left+bar+20" y="111" font-size="28" fill="#287a58" font-weight="700">11 s observées</text>
      <line :x1="left+width" y1="60" :x2="left+width" y2="137" stroke="#a66a24" stroke-width="3" stroke-dasharray="7 5" />
      <text :x="left+width" y="52" text-anchor="end" font-size="20" fill="#a66a24">Cible pédagogique : 120 s</text>
    </g>
  </svg>
</template>

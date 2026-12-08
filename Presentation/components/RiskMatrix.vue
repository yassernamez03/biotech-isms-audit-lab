<script setup lang="ts">
import { audit } from '../data/audit'

const props = withDefaults(defineProps<{ step?: number }>(), { step: 3 })
const x = (v: number) => 100 + (v - .5) * 100
const y = (g: number) => 38 + (4 - g + .5) * 100
const visible = (origin: string) => props.step >= (origin === 'cas' ? 1 : 2)
const offset: Record<string, number> = {
  R1: -22, R6: 22, R2: -22, R8: 22, R4: -22, R7: 22,
}
const tone = (score: number) => score >= 8 ? '#f5dddd' : score >= 4 ? '#f4e6d6' : '#dceee5'
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 490" role="img" aria-label="Matrice initiale des huit risques R1 à R8, gravité et vraisemblance de 1 à 4">
    <g v-for="g in 4" :key="g">
      <rect v-for="v in 4" :key="v" :x="100 + (v-1)*100" :y="38 + (4-g)*100"
        width="100" height="100" :fill="tone(g*v)" stroke="#b8c7d5" stroke-width="1.5" />
    </g>
    <g v-for="i in 4" :key="i" fill="#42658b" font-size="20">
      <text :x="x(i)" y="463" text-anchor="middle">{{ i }}</text>
      <text x="80" :y="y(i)+6" text-anchor="end">{{ i }}</text>
    </g>
    <text x="300" y="486" text-anchor="middle" fill="#42658b" font-size="18">Vraisemblance (V)</text>
    <text x="18" y="239" transform="rotate(-90 18 239)" text-anchor="middle" fill="#42658b" font-size="18">Gravité (G)</text>

    <g v-for="r in audit.risks" :key="r.id" class="fade-in" :opacity="visible(r.origin) ? 1 : 0">
      <circle v-if="r.id === 'R3' && props.step >= 3" :cx="x(r.v)" :cy="y(r.g)" r="29" fill="none" stroke="#b54747" stroke-width="4" />
      <circle :cx="x(r.v) + (offset[r.id] || 0)" :cy="y(r.g)" r="20" :fill="r.g*r.v >= 8 ? '#9f3a3a' : '#875b23'" />
      <text :x="x(r.v) + (offset[r.id] || 0)" :y="y(r.g)+6" text-anchor="middle" fill="white" font-size="16" font-weight="700">{{ r.id }}</text>
    </g>

    <g v-for="(r, index) in audit.risks" :key="'label-'+r.id" class="fade-in" :opacity="visible(r.origin) ? 1 : 0">
      <text :x="560 + (index >= 4 ? 290 : 0)" :y="87 + (index%4)*85" font-size="22" font-weight="700" :fill="r.id === 'R3' && props.step >= 3 ? '#b54747' : '#13283f'">{{ r.id }}</text>
      <text :x="612 + (index >= 4 ? 290 : 0)" :y="87 + (index%4)*85" font-size="19" fill="#13283f">{{ r.name }}</text>
      <text :x="612 + (index >= 4 ? 290 : 0)" :y="111 + (index%4)*85" font-size="16" fill="#60758b">G{{ r.g }} · V{{ r.v }} · {{ r.origin }}</text>
    </g>
    <text x="570" y="461" font-size="18" fill="#42658b">Score local G × V : 1–3 vert · 4–7 orange · 8–16 rouge</text>
  </svg>
</template>

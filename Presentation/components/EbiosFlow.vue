<script setup lang="ts">
const props = withDefaults(defineProps<{ step?: number }>(), { step: 3 })
const blocks = [
  { n: 1, lines: ['Cadrage et socle', 'de sécurité'] },
  { n: 2, lines: ['Sources', 'de risque'] },
  { n: 3, lines: ['Scénarios', 'stratégiques'] },
  { n: 4, lines: ['Scénarios', 'opérationnels'] },
  { n: 5, lines: ['Traitement', 'du risque'] },
]
const visible = (i: number) => props.step >= (i < 2 ? 1 : i < 4 ? 2 : 3)
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 320" role="img" aria-label="Cinq ateliers EBIOS Risk Manager et boucle de suivi">
    <g v-for="(b,i) in blocks" :key="b.n" class="fade-in" :opacity="visible(i) ? 1 : 0">
      <rect :x="10 + i*229" y="56" width="205" height="137" rx="7" fill="#e6eef5" stroke="#42658b" stroke-width="2" />
      <circle :cx="37 + i*229" cy="84" r="18" fill="#13283f" />
      <text :x="37 + i*229" y="91" text-anchor="middle" font-size="20" font-weight="700" fill="white">{{ b.n }}</text>
      <text :x="112 + i*229" y="128" text-anchor="middle" font-size="22" font-weight="700" fill="#13283f">
        <tspan :x="112 + i*229">{{ b.lines[0] }}</tspan>
        <tspan :x="112 + i*229" dy="30">{{ b.lines[1] }}</tspan>
      </text>
    </g>
    <g v-for="i in 4" :key="`a${i}`" class="fade-in" :opacity="visible(i) ? 1 : 0">
      <line :x1="216 + (i-1)*229" y1="124" :x2="235 + (i-1)*229" y2="124" stroke="#287c80" stroke-width="3" />
      <path :d="`M ${235 + (i-1)*229} 124 l -8 -6 v 12 z`" fill="#287c80" />
    </g>
    <g class="fade-in" :opacity="props.step >= 3 ? 1 : 0">
      <path d="M 1037 206 V 250 H 112 V 206" fill="none" stroke="#287c80" stroke-width="2.5" />
      <path d="M 112 206 l -6 10 h 12 z" fill="#287c80" />
      <text x="575" y="283" text-anchor="middle" font-size="21" fill="#287c80">Suivi et amélioration continue</text>
    </g>
  </svg>
</template>

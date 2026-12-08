<script setup lang="ts">
const props = withDefaults(defineProps<{ step?: number }>(), { step: 3 })
</script>

<template>
  <svg class="deck-svg" viewBox="0 0 1152 455" role="img" aria-label="Architecture Docker Compose avec réseaux rdnet et prodnet isolés">
    <rect x="8" y="10" width="1136" height="408" rx="8" fill="none" stroke="#42658b" stroke-width="2" />
    <text x="30" y="45" font-size="23" font-weight="700" fill="#13283f">Docker Compose · aucun port publié</text>
    <g class="fade-in" :opacity="props.step >= 1 ? 1 : 0">
      <rect x="30" y="70" width="540" height="300" rx="8" fill="#edf3f8" stroke="#9fb6cc" stroke-width="2" />
      <text x="300" y="105" text-anchor="middle" font-size="24" fill="#42658b" font-weight="700">rdnet · interne</text>
      <rect x="70" y="145" width="182" height="75" rx="5" fill="white" stroke="#42658b" stroke-width="2" />
      <rect x="350" y="145" width="182" height="75" rx="5" fill="white" stroke="#42658b" stroke-width="2" />
      <text x="161" y="177" text-anchor="middle" font-size="23" fill="#13283f" font-weight="700">partner</text>
      <text x="161" y="203" text-anchor="middle" font-size="17" fill="#60758b">client de test</text>
      <text x="441" y="177" text-anchor="middle" font-size="23" fill="#13283f" font-weight="700">rd</text>
      <text x="441" y="203" text-anchor="middle" font-size="17" fill="#60758b">HTTP : 8080</text>
      <path d="M 253 181 H 348 m -12 -9 l 12 9 -12 9 M 265 172 l -12 9 12 9" fill="none" stroke="#287c80" stroke-width="3" />
      <rect x="340" y="272" width="202" height="61" rx="3" fill="#f8fafc" stroke="#9fb6cc" stroke-width="1.5" />
      <text x="441" y="298" text-anchor="middle" font-size="18" fill="#13283f">rd_data</text>
      <text x="441" y="320" text-anchor="middle" font-size="16" fill="#60758b">audit.jsonl</text>
      <path d="M 441 221 V 271" stroke="#42658b" stroke-width="2" />
    </g>
    <g class="fade-in" :opacity="props.step >= 2 ? 1 : 0">
      <rect x="610" y="70" width="510" height="300" rx="8" fill="#edf3f8" stroke="#9fb6cc" stroke-width="2" />
      <text x="865" y="105" text-anchor="middle" font-size="24" fill="#42658b" font-weight="700">prodnet · interne</text>
      <rect x="762" y="145" width="206" height="75" rx="5" fill="white" stroke="#42658b" stroke-width="2" />
      <text x="865" y="177" text-anchor="middle" font-size="23" fill="#13283f" font-weight="700">prod</text>
      <text x="865" y="203" text-anchor="middle" font-size="17" fill="#60758b">HTTP : 8080</text>
      <rect x="742" y="272" width="246" height="61" rx="3" fill="#f8fafc" stroke="#9fb6cc" stroke-width="1.5" />
      <text x="865" y="298" text-anchor="middle" font-size="18" fill="#13283f">prod_data</text>
      <text x="865" y="320" text-anchor="middle" font-size="16" fill="#60758b">labels.json · audit.jsonl</text>
      <path d="M 865 221 V 271" stroke="#42658b" stroke-width="2" />
    </g>
    <g class="fade-in" :opacity="props.step >= 3 ? 1 : 0">
      <line x1="580" y1="172" x2="600" y2="192" stroke="#b54747" stroke-width="4" />
      <line x1="600" y1="172" x2="580" y2="192" stroke="#b54747" stroke-width="4" />
      <text x="576" y="400" text-anchor="middle" font-size="21" fill="#b54747">Aucune liaison directe de partner vers prod</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ step?: number }>(), { step: 2 })
const controls = [
  { id:'T2', title:'Partage minimal', result:'Laboratoire 200 sans result · IT 403', source:'04_partage.txt', stage:1 },
  { id:'T3', title:'Cloisonnement', result:'Partner vers prod : réseau inaccessible', source:'05_cloisonnement.txt', stage:1 },
  { id:'T4', title:'Intégrité du lot', result:'Production 403 · qualité 200 · HOLD', source:'06_integrite.txt', stage:2 },
  { id:'T5', title:'Journalisation', result:'Traces datées · aucun jeton dans les logs examinés', source:'07_journalisation.txt', stage:2 },
]
</script>

<template>
  <div class="controls">
    <div v-for="c in controls" :key="c.id" class="control fade-cell" :style="{ opacity: props.step >= c.stage ? 1 : 0 }">
      <div class="id">{{ c.id }}</div>
      <div class="title">{{ c.title }}</div>
      <div class="result">{{ c.result }}</div>
      <div class="file">preuves/{{ c.source }}</div>
    </div>
  </div>
</template>

<style scoped>
.controls { display:grid; grid-template-columns:1fr 1fr; gap:26px 46px; }
.control { border-top:3px solid #42658b; min-height:186px; padding-top:13px; position:relative; }
.fade-cell { transition:opacity .25s ease; }
.id { font-size:21px; color:#287c80; font-weight:700; }
.title { font-size:27px; font-weight:700; line-height:1.1; margin-top:5px; }
.result { font-size:22px; line-height:1.19; margin-top:16px; }
.file { font-size:16px; color:#60758b; position:absolute; bottom:3px; }
</style>

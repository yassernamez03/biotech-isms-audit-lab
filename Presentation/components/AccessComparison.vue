<script setup lang="ts">
const props = withDefaults(defineProps<{ step?: number }>(), { step: 3 })
const rows = [
  { identity: 'Anonyme', before: 'Non mesuré', after: '401', afterClass: 'neutral' },
  { identity: 'R&D', before: 'Non mesuré', after: '200', afterClass: 'good' },
  { identity: 'Laboratoire', before: '200 · accès indu', after: '403', afterClass: 'good' },
  { identity: 'Prestataire IT', before: '200 · accès indu', after: '403', afterClass: 'good' },
]
</script>

<template>
  <div class="access-table">
    <div class="access-head">
      <div>Identité</div><div>Avant · RD_STRICT=0</div><div>Après · RD_STRICT=1</div>
    </div>
    <div v-for="r in rows" :key="r.identity" class="access-row">
      <div class="identity">{{ r.identity }}</div>
      <div class="fade-cell" :style="{ opacity: props.step >= 1 ? 1 : 0 }" :class="r.before.startsWith('200') ? 'bad' : 'muted'">{{ r.before }}</div>
      <div class="fade-cell" :style="{ opacity: props.step >= 2 ? 1 : 0 }" :class="r.afterClass">HTTP {{ r.after }}</div>
    </div>
    <div class="access-result fade-cell" :style="{ opacity: props.step >= 3 ? 1 : 0 }">
      NC-01 corrigée selon le retest · seul le rôle R&D lit le résultat complet
    </div>
  </div>
</template>

<style scoped>
.access-table { width:100%; border-top:2px solid #42658b; }
.access-head,.access-row { display:grid; grid-template-columns: 250px 1fr 1fr; gap:22px; align-items:center; border-bottom:1px solid #dce3eb; padding:12px 15px; }
.access-head { font-size:20px; color:#42658b; font-weight:700; }
.access-row { font-size:24px; min-height:64px; }
.identity { font-weight:700; }
.fade-cell { transition:opacity .25s ease; }
.bad { color:#b54747; font-weight:700; }
.good { color:#287a58; font-weight:700; }
.neutral { color:#42658b; font-weight:700; }
.muted { color:#8391a1; font-size:20px; }
.access-result { margin-top:16px; padding:12px 16px; background:#e6f2eb; color:#287a58; font-size:21px; font-weight:700; }
</style>

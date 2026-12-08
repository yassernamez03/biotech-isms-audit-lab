<script setup lang="ts">
defineProps<{ n: number; source: string }>()
</script>

<template>
  <div class="slide-footer">
    <span>ENSET · Audit SGSI</span>
    <span class="source">{{ source }}</span>
    <span>{{ String(n).padStart(2, '0') }} / 12</span>
  </div>
</template>

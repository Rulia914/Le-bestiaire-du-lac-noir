<script setup>
import CreatureCard from './CreatureCard.vue';
import {useBestiaireStore} from '../../stores/index.js';
const store = useBestiaireStore();
</script>

<template>
<div class="grid gap-8 sm:grid-cols-2">
          <!-- Carte 1 -->
          <creature-card />
          <!-- Carte 2 -->
          <creature-card />

          <!-- Carte 3 -->
          <creature-card />

          <!-- Carte 4 -->
          <creature-card />

          <!-- Carte 5 -->
          <creature-card />

          <!-- Carte 6 -->
          <creature-card />

          </div>

</template>
<style scoped></style>
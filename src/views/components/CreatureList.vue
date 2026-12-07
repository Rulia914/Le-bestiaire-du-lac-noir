<script setup>
import CreatureCard from './CreatureCard.vue';
import {useBestiaireStore} from '../../stores/index.js';
const store = useBestiaireStore();
</script>

<template>
<div class="grid gap-8 sm:grid-cols-2">
          <!-- Carte 1 -->
          <CreatureCard
      v-for="creature in store.Bestiaire"
      :key="creature.id"
      :creature="creature"
    />
    </div>

</template>
<style scoped></style>
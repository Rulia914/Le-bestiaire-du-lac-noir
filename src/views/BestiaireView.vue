<script setup>
import CreatureList from './components/CreatureList.vue';
import FavoriteAside from './components/FavoriteAside.vue';
import { useBestiaireStore } from '../stores/index.js';
 
const store = useBestiaireStore();
</script>
<template>
    <main class="mx-auto max-w-6xl px-4 py-10">
      <!-- ===== Écran 1 : le bestiaire ===== -->
      <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <div class="mb-8 flex items-end justify-between">
            <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
            <p class="font-display text-xl tracking-widest text-algue">
              {{ store.creatureCount}} créatures à l'affiche
            </p>
          </div>

          <CreatureList />
        </div>

        <FavoriteAside />
      </section>
    </main>

</template>
<style scoped></style>
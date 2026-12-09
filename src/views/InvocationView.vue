<script setup>
import { ref } from 'vue';
import { useBestiaireStore } from '../stores/index.js';
import { useRouter } from 'vue-router';

const store = useBestiaireStore();
const router = useRouter();

const validTypes = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant'];

const name = ref('');
const type = ref('');
const PV = ref(null);
const ATK = ref(null);
const DEF = ref(null);
const legende = ref('');
const nameError = ref('');
 
function onSubmit() {
  nameError.value =''
  const cleanName = name.value.trim() 
  if (cleanName.length < 2 || cleanName.length > 30) {
    nameError.value = 'Le nom doit contenir entre 2 et 30 caractères.';
    return;
  }
  const alreadyExists = store.Bestiaire.some(
    (creature) => creature.name.trim().toLowerCase() === name.value.trim().toLowerCase()
  );

  if (alreadyExists) {
    nameError.value = 'Ce nom existe déjà dans le Bestiaire.';
    return;
  }

  const creatureData = {
    name: cleanName,
    type: type.value,
    PV: PV.value,
    ATK: ATK.value,
    DEF: DEF.value,
    legende: legende.value.trim(),
  };

  store.invocateCreature(creatureData);
  router.push('/');
}
</script>

<template>
  <section id="invocation" class="mx-auto mt-20 max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">
      Invoquer une créature
    </h1>

    <form
      @submit.prevent="onSubmit"
      class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
    >
      <span
        class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
        >DOSSIER CONFIDENTIEL</span
      >

      <div>
        <label for="nom" class="block font-display text-xl tracking-widest"
          >Nom</label
        >
        <input
          id="nom"
          v-model.lazy="name"
          type="text"
          required
          minlength="2"
          maxlength="30"
          placeholder="Ex. : L'Ombre du ponton"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
        />
        <p v-if="nameError" class="mt-1 text-base text-sang">
          ⚠ {{ nameError }}
        </p>
      </div>

      <div>
        <label for="type" class="block font-display text-xl tracking-widest"
          >Type</label
        >
        <select
          id="type"
          v-model.lazy="type"
          required
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        >
        <option v-for="type in validTypes" :key="type" :value="type">
            {{ type }}
          </option>
        </select>
        
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div>
          <label for="pv" class="block font-display text-xl tracking-widest"
            >♥ PV</label
          >
          <input
            id="pv"
            v-model.lazy.number="PV"
            type="number"
            required
            min="1"
            max="200"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
         
        </div>
        <div>
          <label for="atk" class="block font-display text-xl tracking-widest"
            >♠ Attaque</label
          >
          <input
            id="atk"
            v-model.lazy.number="ATK"
            type="number"
            required
            min="0"
            max="50"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
          
        </div>
        <div>
          <label for="def" class="block font-display text-xl tracking-widest"
            >♦ Défense</label
          >
          <input
            id="def"
            v-model.lazy.number="DEF"
            type="number"
            required
            min="0"
            max="50"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
          
        </div>
      </div>

      <div>
        <label
          for="legende"
          class="block font-display text-xl tracking-widest"
          >Légende (facultatif)</label
        >
        <textarea
          id="legende"
          v-model.lazy="legende"
          maxlength="80"
          rows="3"
          placeholder="Une phrase qui fait frissonner…"
          class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
        ></textarea>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
        >
          ☠ Invoquer
        </button>
        <RouterLink to="/" class="text-encre/70 hover:text-sang">
          ← Retour au bestiaire
        </RouterLink>
      </div>
    </form>
  </section>
</template>

<style scoped></style>
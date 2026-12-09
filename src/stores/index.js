import { defineStore } from 'pinia'

const storageKey = 'bestiaryData'
const lastIdStorageKey = 'bestiaryLastId'

const defaultBestiary = [
  {
    id: 1,
    name: 'La Chose des roseaux',
    type: 'Marais',
    PV: 40,
    ATK: 12,
    DEF: 6,
    legende: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Le Veilleur du phare',
    type: 'Spectre',
    PV: 55,
    ATK: 18,
    DEF: 4,
    legende: "Son faisceau balaie le lac. Il cherche quelqu'un.",
    isFavorite: false,
  },
  {
    id: 3,
    name: "L'Écailleux du Lac noir",
    type: 'Lac',
    PV: 80,
    ATK: 25,
    DEF: 15,
    legende: "Venue des profondeurs, elle n'a jamais pardonné aux plongeurs.",
    isFavorite: false,
  },
  {
    id: 4,
    name: 'La Momie du grenier',
    type: 'Spectre',
    PV: 35,
    ATK: 15,
    DEF: 20,
    legende: 'Enroulée de bandelettes, elle attend dans la poussière.',
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Le Loup-garou du brouillard',
    type: 'Bête',
    PV: 120,
    ATK: 22,
    DEF: 18,
    legende: "On l'entend hurler quand la brume monte du marais.",
    isFavorite: false,
  },
  {
    id: 6,
    name: 'Le Savant maudit',
    type: 'Savant',
    PV: 70,
    ATK: 30,
    DEF: 10,
    legende: 'Il voulait réveiller les morts. Il a réveillé pire.',
    isFavorite: false,
  },
]

function loadBestiary() {
  const savedCreatures = localStorage.getItem(storageKey)
  if (!savedCreatures) return defaultBestiary
  try {
    const recoveredCreatures = JSON.parse(savedCreatures)
    return Array.isArray(recoveredCreatures) ? recoveredCreatures : defaultBestiary
  } catch {
    return defaultBestiary
  }
}

function loadLastId(creatures) {
  const maxCurrentId = creatures.reduce(
    (highestId, creature) => Math.max(highestId, creature.id),
    0
  )
  const savedLastId = Number(localStorage.getItem(lastIdStorageKey))

  return Number.isSafeInteger(savedLastId)
    ? Math.max(maxCurrentId, savedLastId)
    : maxCurrentId
}

export const useBestiaireStore = defineStore('creatures', {
  state: () => {
    const Bestiaire = loadBestiary()
    return {
      Bestiaire,
      lastId: loadLastId(Bestiaire),
    }
  },
  getters: {
    creatureCount: (state) => state.Bestiaire.length,

    favorites(state) {
      return state.Bestiaire.filter(
        creature => creature.isFavorite
      )
    },

    favoriteCount(state) {
      return state.Bestiaire.filter(creature => creature.isFavorite).length
    },

    totalPV(state) {
      return state.Bestiaire
        .filter(creature => creature.isFavorite)
        .reduce((somme, creature) => somme + creature.PV, 0)
    },

    totalATK(state) {
      return state.Bestiaire
        .filter(creature => creature.isFavorite)
        .reduce((somme, creature) => somme + creature.ATK, 0)
    },

    averageATK() {
      const favoriteCount = this.favoriteCount
      return favoriteCount === 0
        ? 0
        : (this.totalATK / favoriteCount).toFixed(1)
    },
  },

  actions: {
    toggleFavoriteById(id) {
      const creature = this.Bestiaire.find((item) => item.id === id)
      if (!creature) return
      creature.isFavorite = !creature.isFavorite
      this.saveBestiary()
    },

    deleteOneById(id) {
      const index = this.Bestiaire.findIndex((item) => item.id === id)
      if (index === -1) return
      this.Bestiaire.splice(index, 1)
      this.saveBestiary()
    },

    invocateCreature(dataForm) {
      if (!dataForm) return

      this.lastId += 1

      const newCreature = {
        ...dataForm,
        id: this.lastId,
        isFavorite: false,
      }

      this.Bestiaire.push(newCreature)
      this.saveBestiary()
    },

    saveBestiary() {
      localStorage.setItem(storageKey, JSON.stringify(this.Bestiaire))
      localStorage.setItem(lastIdStorageKey, String(this.lastId))
    },
  }
})
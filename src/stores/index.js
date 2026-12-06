import { defineStore } from 'pinia'

export const useBestiaireStore = defineStore('creatures', {
  state: () => ({
    Bestiaire: [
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
    ],
  }),

})
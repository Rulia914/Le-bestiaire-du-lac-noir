import { createRouter, createWebHashHistory } from 'vue-router'
import BestiaireView from '../views/BestiaireView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Bestiaire',
      component: () => import('../views/BestiaireView.vue'),
    },
  ],
})

export default router
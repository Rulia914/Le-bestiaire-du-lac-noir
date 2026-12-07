import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'Bestiaire',
      component: () => import('../views/BestiaireView.vue'),
    },
    {
      path: '/Invoquer',
      name: 'Invocation',
      component: () => import('../views/InvocationView.vue'),
    },
  ],
})

export default router
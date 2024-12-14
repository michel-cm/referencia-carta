import { createRouter, createWebHistory } from 'vue-router';
import AwaitView from '../views/AwaitView.vue';
import HomeView from '../views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: AwaitView,
    },
    {
      path: '/temp',
      name: 'temp',
      component: HomeView,
    },
  ],
});

export default router;

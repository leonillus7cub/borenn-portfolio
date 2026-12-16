import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/work/:slug', component: () => import('./views/WorkView.vue') },
    { path: '/admin', component: () => import('./views/admin/AdminView.vue') },
    { path: '/:rest(.*)*', component: () => import('./views/NotFound.vue') },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

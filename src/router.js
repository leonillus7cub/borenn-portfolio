import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

// The menu adds #work or #about to the address. A refresh should start at the top again, so drop it then.
// A link that someone shares, like /#about, is not a refresh and still opens at that section.
if (location.pathname === '/' && performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  history.replaceState(null, '', location.pathname + location.search)
}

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

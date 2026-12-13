// Using hash history instead of web history because GitHub Pages serves static
// files only — there's no server to rewrite /ticked/auth back to index.html.
// Hash history keeps routing entirely in the browser with no server involvement.
import { createRouter, createWebHashHistory } from 'vue-router'
import { supabase } from '../supabase.js'
import Auth from '../pages/Auth.vue'
import Dashboard from '../pages/Dashboard.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/auth',
      name: 'auth',
      component: Auth,
      meta: { requiresGuest: true }
    },
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard,
      meta: { requiresAuth: true }
    }
  ]
})

// getSession() reads the local JWT, so this doesn't fire an extra network request
// on every navigation — unlike getUser() which always hits the server.
router.beforeEach(async (to) => {
  const { data: { session } } = await supabase.auth.getSession()

  if (to.meta.requiresAuth && !session) {
    return { name: 'auth' }
  }
  if (to.meta.requiresGuest && session) {
    return { name: 'dashboard' }
  }
})

export default router

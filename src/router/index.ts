import { createRouter, createWebHistory } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import { setupLayouts } from 'virtual:generated-layouts'

console.log('routes', routes)
// @ts-ignore
const routesx = setupLayouts(routes)
console.log('routesx', routesx)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routesx,
})

export default router

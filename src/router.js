import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue'
import PhotoPage from './components/PhotoPage.vue'
import MapView from './components/MapView.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/photo', component: PhotoPage },
  { path: '/map', component: MapView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

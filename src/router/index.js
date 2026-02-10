import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Epicerie from '../views/Epicerie.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home
        },
        {
            path: '/epicerie',
            name: 'epicerie',
            component: Epicerie
        },
        {
            path: '/services',
            name: 'services',
            component: () => import('../views/Services.vue')
        }
    ]
})

export default router

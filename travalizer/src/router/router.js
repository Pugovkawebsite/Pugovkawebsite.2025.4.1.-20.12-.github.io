import { createRouter, createWebHistory } from 'vue-router';
import Main from "../pages/Main.vue";
import Registration from "../pages/Registration.vue";

const routes = [
    {
        path: '/signin',
        component: Main
    },
    {
        path: '/signup',
        component: Registration
    }

]

const router = createRouter({
    routes,
    history: createWebHistory()
})

export default router;
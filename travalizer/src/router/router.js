import { createRouter, createWebHistory } from 'vue-router';
import Main from "../pages/Main.vue";
import Registration from "../pages/Registration.vue";
import List from "../pages/List.vue";

const routes = [
    {
        path: '/',
        component: Main
    },
    {
        path: '/signup',
        component: Registration
    },
    {
        path: '/list',
        component: List
    }

]

const router = createRouter({
    routes,
    history: createWebHistory()
})

export default router;
import { createWebHistory, createRouter } from "vue-router"

const routes = [
    {
        path: "/",
        name: "Home",
        component: () => import("@/views/PageHome.vue"),
    },
    {
        path: "/contact",
        name: "Contact",
        component: () => import("@/views/PageContact.vue"),
    },
    {
        path: "/privacy",
        name: "Privacy",
        component: () => import("@/views/PagePrivacy.vue"),
    },
    {
        path: "/terms-of-use",
        name: "TermsOfUse",
        component: () => import("@/views/PageTermsOfUse.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior (to) {
        return to.hash === '' ? { top: 0 } : {el: to.hash,top: 70}
    }
});

export default router;

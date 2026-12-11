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
    {
        path: "/:locale(en|es)/:pathMatch(.*)*",
        redirect: to => {
            const rest = to.params.pathMatch
            const path = Array.isArray(rest) ? rest.join("/") : (rest || "")
            return "/" + path
        }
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

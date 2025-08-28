import { createRouter as createVueRouter, createWebHistory } from "vue-router"

import HomePageView from "@/views/HomePageView.vue"
import AxisView from "@/views/AxisView.vue"
import AlliesView from "@/views/AlliesView.vue"
import SideDetailsView from "@/views/SideDetailsView.vue"
import FiguresView from "@/views/FiguresView.vue"
import VehiclesView from "@/views/VehiclesView.vue"
import WeaponsView from "@/views/WeaponsView.vue"
import BattlesView from "@/views/BattlesView.vue"
import AdminView from "@/views/AdminView.vue"

const createRouter = () => {
    const router = createVueRouter({
        history: createWebHistory(import.meta.env.BASE_URL),
        routes: [
            {
                path: "/",
                name: "home-page",
                component: HomePageView,
            },
            {
                path: "/axis",
                name: "axis",
                component: AxisView,
            },
            {
                path: "/axis/:id",
                name: "axis-details",
                component: SideDetailsView,
            },
            {
                path: "/:side/:id/figures",
                name: "figures",
                component: FiguresView,
            },
            {
                path: "/:side/:id/vehicles",
                name: "vehicles",
                component: VehiclesView,
            },
            {
                path: "/:side/:id/weapons",
                name: "weapons",
                component: WeaponsView,
            },
            {
                path: "/:side/:id/battles",
                name: "battles",
                component: BattlesView,
            },
            {
                path: "/allies",
                name: "allies",
                component: AlliesView,
            },
            {
                path: "/admin",
                name: "admin",
                component: AdminView,
            },
            {
                path: "/allies/:id",
                name: "allies-details",
                component: SideDetailsView,
            },
        ],
    })

    return router
}
export default createRouter

import { createRouter as createVueRouter, createWebHistory } from "vue-router"

import HomePageView from "@/views/HomePageView.vue"
import AxisView from "@/views/AxisView.vue"
import AlliesView from "@/views/AlliesView.vue"
import AxisDetailsView from "@/views/AxisDetailsView.vue"
import AxisFiguresView from "@/views/AxisFiguresView.vue"
import AxisVehiclesView from "@/views/AxisVehiclesView.vue"
import AxisWeaponsView from "@/views/AxisWeaponsView.vue"
import AxisBattlesView from "@/views/AxisBattlesView.vue"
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
                component: AxisDetailsView,
            },
            {
                path: "/axis/:id/figures",
                name: "axis-figures",
                component: AxisFiguresView,
            },
            {
                path: "/axis/:id/vehicles",
                name: "axis-vehicles",
                component: AxisVehiclesView,
            },
            {
                path: "/axis/:id/weapons",
                name: "axis-weapons",
                component: AxisWeaponsView,
            },
            {
                path: "/axis/:id/battles",
                name: "axis-battles",
                component: AxisBattlesView,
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
        ],
    })

    return router
}
export default createRouter

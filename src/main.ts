import "@/assets/styles/main.scss"

import { createApp } from "vue"

import App from "@/App.vue"

import { registerPlugins } from "@/plugins"
import { registerDirectives } from "./directives"

const app = createApp(App)

registerPlugins(app).
    then(() => registerDirectives(app)).
    then(() => app.mount("#app"))

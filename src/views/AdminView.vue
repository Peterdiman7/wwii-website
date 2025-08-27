<template>
    <div :class="extractCssClass('content-wrapper', $style)">
        <div>
            <h1>Admin View</h1>
            <p>Създаване на фигури, превозни средства, държави, оръжия и битки</p>
        </div>

        <div :class="extractCssClass('tabs', $style)">
            <button v-for="t in tabs" :key="t.key" :class="extractCssClass({ tab: true, active: activeTab === t.key }, $style)" @click="activeTab = t.key">
                <span>{{ t.label }}</span>
            </button>
        </div>

        <section :class="extractCssClass('panel', $style)">
            <CreateFigure v-if="activeTab === 'figures'" />
            <CreateVehicle v-else-if="activeTab === 'vehicles'" />
            <CreateCountry v-else-if="activeTab === 'countries'" />
            <CreateWeapon v-else-if="activeTab === 'weapons'" />
            <CreateBattle v-else-if="activeTab === 'battles'" />
        </section>

        <section class="result" v-if="lastResponse">
            <h3>Сървър отговор</h3>
            <pre>{{ lastResponse }}</pre>
        </section>
    </div>
</template>

<script setup lang="ts">
import CreateBattle from '@/components/CreateBattle.vue'
import CreateCountry from '@/components/CreateCountry.vue'
import CreateFigure from '@/components/CreateFigure.vue'
import CreateVehicle from '@/components/CreateVehicle.vue'
import CreateWeapon from '@/components/CreateWeapon.vue'
import { extractCssClass } from '@/utils'
import { reactive, ref } from 'vue'

const API_BASE = 'https://ww2-zakd.onrender.com/api'

const endpoints = {
    vehicles: `${API_BASE}/vehicles`,
    countries: `${API_BASE}/countries`,
    weapons: `${API_BASE}/weapons`,
    battles: `${API_BASE}/battles`,
}

const tabs = [
    { key: 'figures', label: 'Figures' },
    { key: 'vehicles', label: 'Vehicles' },
    { key: 'countries', label: 'Countries' },
    { key: 'weapons', label: 'Weapons' },
    { key: 'battles', label: 'Battles' },
]
const activeTab = ref<'figures' | 'vehicles' | 'countries' | 'weapons' | 'battles'>('figures')

/** VEHICLE TYPES — matches your enum */
const vehicleTypes = [
    'LIGHT_TANK', 'MEDIUM_TANK', 'HEAVY_TANK', 'TANK_DESTROYER', 'SELF_PROPELLED_GUN',
    'ARMORED_CAR', 'HALF_TRACK', 'TRUCK', 'UTILITY_CAR', 'MOTORCYCLE', 'AMPHIBIOUS_VEHICLE', 'ENGINEERING_VEHICLE'
]

/** Forms state */
const figure = reactive<any>({
    name: '', side: '', description: '', imgUrl: '', countryId: undefined, extras: []
})
const vehicle = reactive<any>({
    name: '', description: '', imgUrl: '', vehicleType: '', countryId: undefined, extras: []
})
const country = reactive<any>({
    name: '', code: '', flagUrl: '', description: '', extras: []
})
const weapon = reactive<any>({
    name: '', description: '', imgUrl: '', kind: '', countryId: undefined, extras: []
})
const battle = reactive<any>({
    name: '', description: '', imgUrl: '', startDate: '', endDate: '', location: '', extras: []
})

const loading = reactive({
    figures: false, vehicles: false, countries: false, weapons: false, battles: false
})

const lastResponse = ref<string>('')

// async function submitFigure() {
//     loading.figures = true
//     try {
//         // If your API expects /figures/country/{id}, switch here.
//         const body = payloadWithExtras({
//             name: figure.name,
//             description: figure.description,
//             imgUrl: figure.imgUrl,
//             side: figure.side,
//             countryId: figure.countryId
//         }, figure.extras)
//         await send(endpoints.figures, body)
//     } finally {
//         loading.figures = false
//     }
// }

// async function submitVehicle() {
//     loading.vehicles = true
//     try {
//         const cid = vehicle.countryId
//         if (!cid) throw new Error('Country ID е задължително (използва се в URL).')
//         const body = payloadWithExtras({
//             name: vehicle.name,
//             description: vehicle.description,
//             imgUrl: vehicle.imgUrl,
//             vehicleType: vehicle.vehicleType
//         }, vehicle.extras)
//         await send(`${endpoints.vehicles}/country/${cid}`, body)
//     } finally {
//         loading.vehicles = false
//     }
// }

// async function submitCountry() {
//     loading.countries = true
//     try {
//         const body = payloadWithExtras({
//             name: country.name,
//             code: country.code,
//             flagUrl: country.flagUrl,
//             description: country.description
//         }, country.extras)
//         await send(endpoints.countries, body)
//     } finally {
//         loading.countries = false
//     }
// }

// async function submitWeapon() {
//     loading.weapons = true
//     try {
//         const body = payloadWithExtras({
//             name: weapon.name,
//             description: weapon.description,
//             imgUrl: weapon.imgUrl,
//             kind: weapon.kind,
//             countryId: weapon.countryId
//         }, weapon.extras)
//         await send(endpoints.weapons, body)
//     } finally {
//         loading.weapons = false
//     }
// }

// async function submitBattle() {
//     loading.battles = true
//     try {
//         const body = payloadWithExtras({
//             name: battle.name,
//             description: battle.description,
//             imgUrl: battle.imgUrl,
//             startDate: battle.startDate || null,
//             endDate: battle.endDate || null,
//             location: battle.location
//         }, battle.extras)
//         await send(endpoints.battles, body)
//     } finally {
//         loading.battles = false
//     }
// }
</script>

<style lang="scss" module>
.content-wrapper {
    max-width: 1100px;
    margin: 0 auto;
    padding: 24px;
    color: #e8e8ef;
}

.panel {
    background: #1c1c2b;
    border: 1px solid #2b2b42;
    border-radius: 16px;
    padding: 18px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, .35);
}

.tabs {
    display: flex;
    gap: 8px;
    margin: 18px 0 12px;
    flex-wrap: wrap;
}

.tab {
    background: #2a2a3b;
    border: 1px solid #3a3a52;
    border-radius: 999px;
    padding: 8px 14px;
    cursor: pointer;
    font-weight: 600;
    transition: transform .15s ease, background .15s ease, border-color .15s ease;
}

.tab:hover {
    transform: translateY(-1px);
}

.tab.active {
    background: linear-gradient(135deg, #4f46e5, #7c3aed);
    border-color: transparent;
}
</style>

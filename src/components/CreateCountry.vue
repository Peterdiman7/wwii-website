<template>
    <div class="d-flex flex-column gap-5">
        <div class="d-flex flex-column gap-4 form-box">
            <input v-model="formData.name" type="text" placeholder="Name:" />
            <input v-model="formData.description" type="text" placeholder="Description:" />
            <FormDropdown v-model:selected-item="formData.side" :items="sides" />
            <input v-model="formData.imgUrl" type="text" placeholder="Image url:" />
            <button @click="submitCountry" :class="extractCssClass('btn-submit', $style)">Запиши</button>
        </div>
        <div :class="extractCssClass('vehicles-grid', $style)">
            <div v-for="country in countriesData" :key="country.id" :class="extractCssClass('vehicle-card', $style)">
                <img :src="country.imgUrl" :alt="country.name" :class="extractCssClass('vehicle-img', $style)" />
                <h4>{{ country.name }}</h4>
                <p>{{ country.description }}</p>
                <p>Side: {{ country.side }}</p>
                <button @click="deleteCountry(country.id)"
                    :class="extractCssClass('btn-delete', $style)">Delete</button>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
type Country = {
    id: number,
    name: string,
    description: string,
    side: string,
    imgUrl: string
}
</script>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'

import FormDropdown from './FormDropdown.vue'
import { extractCssClass } from '@/utils'

const API_BASE = 'https://ww2-zakd.onrender.com/api'
const countriesData = ref<Country[]>([])

const fetchCountries = async () => {
    const res = await fetch(`${API_BASE}/countries`)
    countriesData.value = await res.json()
}

onMounted(async () => {
    await fetchCountries()
})

const formData = reactive({
    name: '',
    side: "AXIS",
    description: '',
    imgUrl: '',
})

const sidesArray: Array<string> = ['AXIS', 'ALLIES', 'NEUTRAL']
const sides = sidesArray.map((side) => ({
    title: side,
    value: side,
}))

const submitCountry = async () => {
    try {
        const response = await fetch(`${API_BASE}/countries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        })
        if (!response.ok) throw new Error(`Error: ${response.status}`)

        const result = await response.json()
        console.log('Vehicle created:', result)

        // reset form
        Object.assign(formData, {
            name: '',
            side: "AXIS",
            description: '',
            imgUrl: '',
        })

        await fetchCountries()
    } catch (err) {
        console.error('Failed to create country:', err)
    }
}

const deleteCountry = async (id: number) => {
    try {
        const response = await fetch(`${API_BASE}/countries/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error(`Error: ${response.status}`)

        countriesData.value = countriesData.value.filter((v) => v.id !== id)
    } catch (err) {
        console.error('Failed to delete country:', err)
    }
}
</script>

<style lang="scss" module>
.form-box {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

input {
    border: 1px solid white;
    color: wheat;
    padding: 8px;
    border-radius: 6px;
    background-color: #222;
}

.btn-submit {
    background-color: red;
    color: white;
    padding: 8px 12px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
}

.vehicles-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
}

.vehicle-card {
    background-color: #222;
    padding: 12px;
    border-radius: 10px;
    text-align: center;
    color: white;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.vehicle-img {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: 6px;
}

.btn-delete {
    background-color: #ff4444;
    border: none;
    padding: 6px 10px;
    border-radius: 6px;
    cursor: pointer;
    color: white;
}
</style>

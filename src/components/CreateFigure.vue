<template>
    <div class="d-flex flex-column gap-5">
        <div class="d-flex flex-column gap-4 form-box">
            <input v-model="formData.name" type="text" placeholder="Name:" />
            <input v-model="formData.description" type="text" placeholder="Description:" />
            <FormDropdown v-model:selected-item="formData.side" :items="chartPeriods" />
            <input v-model="formData.imgUrl" type="text" placeholder="Image url:" />
            <FormDropdown v-model:selected-item="formData.countryId" :items="countries" />
            <button @click="submitFigure" :class="extractCssClass('btn-submit', $style)">Запиши</button>
        </div>
        <div :class="extractCssClass('figures-grid', $style)">
            <div v-for="figure in figuresData" :key="figure.id" :class="extractCssClass('figure-card', $style)">
                <img :src="figure.imgUrl" :alt="figure.name" :class="extractCssClass('figure-img', $style)" />
                <h4>{{ figure.name }}</h4>
                <p :class="extractCssClass('description', $style)">{{ figure.description }}</p>
                <p>Side: {{ figure.side }}</p>
                <p>Country ID: {{ figure.countryId }}</p>
                <button @click="deleteFigure(figure.id)" :class="extractCssClass('btn-delete', $style)">Delete</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import FormDropdown from './FormDropdown.vue'
import { extractCssClass } from '@/utils'

const API_BASE = 'https://ww2-zakd.onrender.com/api'
const responseData = ref([])
const figuresData = ref([])

const countriesData = computed(() =>
    responseData.value.map((country) => ({
        name: country.name,
        id: country.id,
    }))
)

const fetchCountries = async () => {
    const res = await fetch(`${API_BASE}/countries`)
    responseData.value = await res.json()
}

const fetchFigures = async () => {
    const res = await fetch(`${API_BASE}/figures`)
    figuresData.value = await res.json()
}

onMounted(async () => {
    await fetchCountries()
    await fetchFigures()
})

const formData = reactive({
    name: '',
    description: '',
    side: 'NEUTRAL',
    imgUrl: '',
    countryId: 16,
})

const sides: Array<string> = ['AXIS', 'ALLIES', 'NEUTRAL', 'COLLABORATOR']
const chartPeriods = sides.map((side) => ({
    title: side,
    value: side,
}))

const countries = computed(() =>
    countriesData.value.map((country) => ({
        title: country.name,
        value: country.id,
    }))
)

const submitFigure = async () => {
    try {
        const response = await fetch(`${API_BASE}/figures`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        })

        if (!response.ok) throw new Error(`Error: ${response.status}`)

        const result = await response.json()
        console.log('Figure created:', result)

        Object.assign(formData, {
            name: '',
            description: '',
            side: 'NEUTRAL',
            imgUrl: '',
            countryId: 16,
        })

        await fetchFigures()
    } catch (err) {
        console.error('Failed to create figure:', err)
    }
}

const deleteFigure = async (id: number) => {
    if (!confirm('Сигурни ли сте, че искате да изтриете тази фигура?')) return
    try {
        const response = await fetch(`${API_BASE}/figures/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error(`Error: ${response.status}`)

        figuresData.value = figuresData.value.filter((figure) => figure.id !== id)
    } catch (err) {
        console.error('Failed to delete figure:', err)
    }
}
</script>

<style lang="scss" module>
.form-box {
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.description {
    display: -webkit-box;
    line-clamp: 3;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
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

.figures-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
}

.figure-card {
    background-color: #222;
    padding: 12px;
    border-radius: 10px;
    text-align: center;
    color: white;
    display: flex;
    flex-direction: column;
    gap: 8px;
    justify-content: space-between;
    height: 530px;
}

.figure-img {
    width: 100%;
    height: 300px;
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

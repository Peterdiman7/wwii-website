<template>
  <div class="d-flex flex-column gap-5">
    <!-- Form -->
    <div class="d-flex flex-column gap-4 form-box">
      <input v-model="formData.name" type="text" placeholder="Name:" />
      <input v-model="formData.description" type="text" placeholder="Description:" />
      <FormDropdown v-model:selected-item="formData.vehicleType" :items="vehicleTypes" />
      <input v-model="formData.imgUrl" type="text" placeholder="Image url:" />
      <FormDropdown v-model:selected-item="formData.countryId" :items="countries" />
      <button @click="submitVehicle" class="btn-submit">Запиши</button>
    </div>

    <!-- Vehicles visualization -->
    <div class="vehicles-grid">
      <div v-for="vehicle in vehiclesData" :key="vehicle.id" class="vehicle-card">
        <img :src="vehicle.imgUrl" :alt="vehicle.name" class="vehicle-img" />
        <h4>{{ vehicle.name }}</h4>
        <p>{{ vehicle.description }}</p>
        <p>Type: {{ vehicle.vehicleType }}</p>
        <p>Country ID: {{ vehicle.countryId }}</p>
        <button @click="deleteVehicle(vehicle.id)" class="btn-delete">Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import FormDropdown from './FormDropdown.vue'

const API_BASE = 'https://ww2-zakd.onrender.com/api'
const responseData = ref([])
const vehiclesData = ref([])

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

const fetchVehicles = async () => {
  const res = await fetch(`${API_BASE}/vehicles`)
  vehiclesData.value = await res.json()
}

onMounted(async () => {
  await fetchCountries()
  await fetchVehicles()
})

const formData = reactive({
  name: '',
  description: '',
  vehicleType: 'LIGHT_TANK',
  imgUrl: '',
  countryId: 16,
})

const allVehicleTypes: Array<string> = [
  'LIGHT_TANK',
  'MEDIUM_TANK',
  'HEAVY_TANK',
  'TANK_DESTROYER',
  'SELF_PROPELLED_GUN',
  'ARMORED_CAR',
  'HALF_TRACK',
  'TRUCK',
  'UTILITY_CAR',
  'MOTORCYCLE',
  'AMPHIBIOUS_VEHICLE',
  'ENGINEERING_VEHICLE',
]
const vehicleTypes = allVehicleTypes.map((vehicleType) => ({
  title: vehicleType,
  value: vehicleType,
}))

const countries = computed(() =>
  countriesData.value.map((country) => ({
    title: country.name,
    value: country.id,
  }))
)

// Submit vehicle
const submitVehicle = async () => {
  try {
    const response = await fetch(`${API_BASE}/vehicles/country/${formData.countryId}`, {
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
      description: '',
      vehicleType: 'LIGHT_TANK',
      imgUrl: '',
      countryId: 16,
    })

    await fetchVehicles() // refresh list
  } catch (err) {
    console.error('Failed to create vehicle:', err)
  }
}

// Delete vehicle
const deleteVehicle = async (id: number) => {
  try {
    const response = await fetch(`${API_BASE}/vehicles/${id}`, { method: 'DELETE' })
    if (!response.ok) throw new Error(`Error: ${response.status}`)

    vehiclesData.value = vehiclesData.value.filter((v) => v.id !== id)
  } catch (err) {
    console.error('Failed to delete vehicle:', err)
  }
}
</script>

<style scoped>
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

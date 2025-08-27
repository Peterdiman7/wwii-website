<template>
  <div class="container">
    <!-- FORM -->
    <div class="form-box">
      <input
        v-model="formData.name"
        class="input-field"
        type="text"
        placeholder="Battle Name:"
      />

      <input
        v-model="formData.location"
        class="input-field"
        type="text"
        placeholder="Location:"
      />

      <input
        v-model="formData.imgUrl"
        class="input-field"
        type="text"
        placeholder="Image url:"
      />

      <!-- Preview -->
      <div v-if="formData.imgUrl" class="img-preview-wrap">
        <img
          :src="formData.imgUrl"
          :alt="formData.name || 'preview'"
          @error="imgError = true"
          v-show="!imgError"
          class="img-preview"
        />
        <div v-if="imgError" class="img-broken">Preview not available</div>
      </div>

      <!-- Multi-Select Countries -->
      <div class="multi-select">
        <label>Participants:</label>
        <div class="options">
          <label
            v-for="c in countries"
            :key="c.value"
            class="option"
          >
            <input
              type="checkbox"
              :value="c.value"
              v-model="formData.countryIds"
            />
            {{ c.title }}
          </label>
        </div>
      </div>

      <div class="form-actions">
        <button @click="submitBattle" class="btn-submit">Запиши</button>
        <button @click="resetForm" class="btn-ghost">Изчисти</button>
      </div>
    </div>

    <!-- BATTLE CARDS -->
    <div class="battles-grid" v-if="battles.length">
      <div v-for="b in battles" :key="b.id" class="battle-card">
        <div class="card-media">
          <img
            :src="b.imgUrl"
            :alt="b.name"
            class="card-img"
            @error="onCardImageError($event)"
          />
        </div>

        <div class="card-body">
          <h4 class="card-title">{{ b.name }}</h4>
          <p class="card-desc">{{ b.location }}</p>
          <div class="card-meta">
            <span class="pill">Countries: {{ b.countryIds?.length || 0 }}</span>
            <span class="muted">ID: {{ b.id }}</span>
          </div>
        </div>

        <div class="card-footer">
          <button @click="confirmDelete(b.id)" class="btn-delete">Изтрий</button>
        </div>
      </div>
    </div>

    <div v-else class="empty">Няма налични битки.</div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import FormDropdown from './FormDropdown.vue'

const API_BASE = 'https://ww2-zakd.onrender.com/api'
const battles = ref<any[]>([])
const countriesResponse = ref<any[]>([])
const imgError = ref(false)

onMounted(() => {
  fetchBattles()
  fetchCountries()
})

async function fetchBattles() {
  try {
    const res = await fetch(`${API_BASE}/battles`)
    battles.value = await res.json()
  } catch (err) {
    console.error('Failed to load battles:', err)
  }
}

async function fetchCountries() {
  try {
    const res = await fetch(`${API_BASE}/countries`)
    countriesResponse.value = await res.json()
  } catch (err) {
    console.error('Failed to load countries:', err)
  }
}

const countries = computed(() =>
  countriesResponse.value.map((c) => ({
    title: c.name,
    value: c.id,
  }))
)

const formData = reactive({
  name: '',
  location: '',
  imgUrl: '',
  countryIds: [] as number[],
})

const resetForm = () => {
  imgError.value = false
  Object.assign(formData, {
    name: '',
    location: '',
    imgUrl: '',
    countryIds: [],
  })
}

const submitBattle = async () => {
  try {
    const res = await fetch(`${API_BASE}/battles`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await fetchBattles()
    resetForm()
  } catch (err) {
    console.error('Failed to create battle:', err)
  }
}

const confirmDelete = (id: number) => {
  if (!confirm('Сигурни ли сте, че искате да изтриете тази битка?')) return
  deleteBattle(id)
}

const deleteBattle = async (id: number) => {
  try {
    const res = await fetch(`${API_BASE}/battles/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    battles.value = battles.value.filter((b) => b.id !== id)
  } catch (err) {
    console.error('Delete failed:', err)
  }
}

const onCardImageError = (e: Event) => {
  const img = e.target as HTMLImageElement
  img.style.display = 'none'
}
</script>

<style scoped>
/* Reuse same styles from countries/figures for consistent look */

.container {
  max-width: 1100px;
  margin: 18px auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: #eaeaea;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial;
}

.form-box {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  align-items: start;
}

.input-field {
  border: 1px solid white;
  color: wheat;
  background: #111;
  padding: 10px 12px;
  border-radius: 8px;
  width: 100%;
}

.img-preview-wrap {
  grid-column: 1 / span 1;
  display: flex;
  align-items: center;
  gap: 10px;
}
.img-preview {
  width: 96px;
  height: 64px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #333;
  background: #222;
}
.img-broken {
  color: #ffb4b4;
  font-size: 0.85rem;
}

.multi-select {
  grid-column: 1 / span 3;
  background: #111;
  border: 1px solid #333;
  padding: 10px;
  border-radius: 8px;
}
.options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}
.option {
  display: flex;
  align-items: center;
  gap: 6px;
}

.form-actions {
  grid-column: 1 / span 3;
  display: flex;
  gap: 10px;
}
.btn-submit {
  background: #dc2626;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
.btn-ghost {
  background: transparent;
  color: #eaeaea;
  border: 1px solid #444;
  padding: 8px 12px;
  border-radius: 8px;
}

.battles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.battle-card {
  background: #1b1b1f;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  height: 320px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}
.card-media {
  flex: 0 0 auto;
}
.card-img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
}
.card-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}
.card-desc {
  font-size: 0.9rem;
  color: #d6d6d6;
}
.card-meta {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  font-size: 0.8rem;
}
.pill {
  background: #3a3a52;
  padding: 3px 6px;
  border-radius: 999px;
}
.card-footer {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}
.btn-delete {
  background: #b91c1c;
  border: none;
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}
.empty {
  text-align: center;
  color: #aaa;
  padding: 20px;
}
</style>

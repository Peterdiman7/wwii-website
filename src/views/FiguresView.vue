<template>
	<div :class="extractCssClass('figures-container', $style)">
		<div v-for="figure in figures" :key="figure.name" :class="extractCssClass('figure-card', $style)">
			<div :class="extractCssClass('figure-img', $style)">
				<img :src="figure.imgUrl" :alt="figure.name">
			</div>
			<div :class="extractCssClass('figure-info', $style)">
				<h3>{{ figure.name }}</h3>
				<p :class="extractCssClass('description', $style)">{{ figure.description }}</p>
				<span :class="extractCssClass('figure-side', $style)">{{ figure.side }}</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { extractCssClass } from '@/utils'
import { computed, onMounted, ref } from 'vue'

import { useRoute } from 'vue-router'

const { params } = useRoute()

const countryDetails = ref<any>({})
const figures = computed(() => countryDetails.value.figures || [])

onMounted(() => {
	fetch(`https://ww2-zakd.onrender.com/api/countries/${params.id}`)
		.then(res => res.json())
		.then(data => countryDetails.value = data)
})
</script>

<style lang="scss" module>
.figures-container {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
	gap: 1.5rem;
	padding: 2rem;
}

.description {
	display: -webkit-box;
	line-clamp: 3;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.figure-card {
	background: #1e1e2f;
	color: #f5f5f5;
	border-radius: 12px;
	overflow: hidden;
	box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
	transition: transform 0.3s, box-shadow 0.3s;

	&:hover {
		transform: translateY(-5px);
		box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
	}
}

.figure-img img {
	width: 100%;
	height: 250px;
	object-fit: cover;
}

.figure-info {
	padding: 1rem;
}

.figure-info h3 {
	margin: 0;
	font-size: 1.2rem;
	font-weight: 600;
}

.figure-info p {
	font-size: 0.9rem;
	margin: 0.5rem 0;
	color: #ccc;
}

.figure-side {
	display: inline-block;
	margin-top: 0.5rem;
	padding: 0.3rem 0.6rem;
	border-radius: 6px;
	font-size: 0.75rem;
	background-color: #44475a;
	color: #fff;
	text-transform: uppercase;
	letter-spacing: 0.5px;
}
</style>

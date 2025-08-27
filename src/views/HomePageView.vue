<template>
	<div :class="extractCssClass('container', $style)">
		<!-- Axis -->
		<div :class="extractCssClass('half', $style)">
			<div @click="router.push({name: 'axis'})" :class="extractCssClass('image-wrapper', $style)">
				<img src="../assets/images/axis.jpg" alt="axis" />
				<div :class="extractCssClass('title-overlay', $style)">Оста</div>
			</div>
		</div>
		<!-- Allies -->
		<div :class="extractCssClass('half', $style)">
			<div @click="router.push({name: 'allies'})" :class="extractCssClass('image-wrapper', $style)">
				<img src="../assets/images/allies.webp" alt="allies" />
				<div :class="extractCssClass('title-overlay', $style)">Съюзниците</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

import { useRouter } from 'vue-router'

import { extractCssClass } from '@/utils'

import apocalypseAudio from '../assets/audio/Apocalypse.ogg'

const router = useRouter()

onMounted(() => {
	fetch("https://ww2-zakd.onrender.com/api/countries")
		.then(res => res.json())
		.then(data => console.log(data))

	const audio = new Audio(apocalypseAudio)
	audio.volume = 0.5
	audio.loop = true
	audio.play().catch((err) =>
		console.warn(
			'Autoplay blocked. Consider triggering playback after user interaction.',
			err
		)
	)
})
</script>

<style module lang="scss">
@import "../assets/styles/global.scss";
@import "../assets/styles/variables.scss";
.container {
	display: flex;
	flex-direction: row;
	gap: 10px;
	width: 100vw;
	height: 100vh;
	margin: 0;
	padding: 0;

	@media screen and (width <= "1100px") {
		flex-direction: column;
		width: 100%;
	}
}

.half {
	width: 50%;
	height: 100%;
	overflow: hidden;

	@media screen and (width <= "1100px") {
		width: 100%;
	}
}

.image-wrapper {
	position: relative;
	width: 100%;
	height: 100%;
	overflow: hidden;
}

.image-wrapper img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
	transition: transform .25s ease;

	&:hover {
		transform: scale(0.975);
		border-radius: 9px;
		cursor: pointer;
	}
}

.title-overlay {
	position: absolute;
	inset: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 3rem;
	font-weight: bold;
	color: white;
	background: rgba(0, 0, 0, 0.35);
	opacity: 0;
	transition: opacity 0.3s ease;
	text-transform: uppercase;
	letter-spacing: 2px;
	pointer-events: none;
	@extend .font-family--inter-light;
		
	@media screen and (width <= "1100px") {
		font-size: 2rem;
	}
}

.image-wrapper:hover .title-overlay {
	opacity: 1;
}
</style>

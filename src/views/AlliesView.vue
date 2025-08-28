<template>
    <div :class="extractCssClass('content-wrapper', $style)">
        <div :class="extractCssClass('country-cards-wrapper', $style)">
            <div v-for="country in countries">
                <div @click="router.push({ name: 'allies-details', params: { id: country.id } })"
                    :class="extractCssClass('country-cards-wrapper--card', $style)">
                    <img :class="extractCssClass('img', $style)" :src="country.img" :alt="country.name">
                    <div :class="extractCssClass('overlay', $style)"></div>
                    <span>{{ country.name }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

import { extractCssClass } from '@/utils'
import { useRouter } from 'vue-router'

const router = useRouter()

const countriesData = ref([])

onMounted(() => {
    fetch("https://ww2-zakd.onrender.com/api/countries")
        .then(res => res.json())
        .then(data => countriesData.value = data)
})

const countries = computed(() =>
    countriesData.value
        .filter((x) => x.side === 'ALLIES')
        .map(x => ({
            id: x.id,
            name: x.name,
            description: x.description,
            img: x.imgUrl
        }))
)
</script>

<style lang="scss" module>
.content-wrapper {
    padding: 16px;

    .country-cards-wrapper {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;

        &--card {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 250px;
            height: 200px;
            border-radius: 9px;
            position: relative;

            &:hover {
                cursor: pointer;

                .img {
                    transform: scale(0.9);
                }
            }

            &:hover .overlay {
                opacity: 1;
            }

            .img {
                width: 200px;
                height: 120px;
                transition: transform .25s ease;
            }

            .overlay {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 3rem;
                font-weight: bold;
                color: white;
                border-radius: 9px;
                background: rgba(0, 0, 0, 0.25);
                opacity: 0;
                transition: opacity 0.3s ease;
                text-transform: uppercase;
                letter-spacing: 2px;
                pointer-events: none;

                @media screen and (width <="1100px") {
                    font-size: 2rem;
                }
            }
        }
    }
}
</style>
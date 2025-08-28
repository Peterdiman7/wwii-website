<template>
    <div :class="extractCssClass('content-wrapper', $style)">
        <div :class="extractCssClass('category-cards-wrapper', $style)">
            <div>
                <div @click="router.push({ name: 'figures', params: { side, id: params.id } })"
                    :class="extractCssClass('category-cards-wrapper--card', $style)">
                    <img :class="extractCssClass('img', $style)"
                        src="https://media.istockphoto.com/id/143176308/photo/war-weary-wwii-soldier-during-a-retrospective-moment.jpg?s=612x612&w=0&k=20&c=xXuNpqXywQtz2w50CMLX7y48ivDnYO1NGE1tSPkAoEE="
                        alt="people">
                    <div :class="extractCssClass('overlay', $style)"></div>
                    <span>Figures</span>
                </div>
                <div @click="router.push({ name: 'vehicles', params: { side, id: params.id } })"
                    :class="extractCssClass('category-cards-wrapper--card', $style)">
                    <img :class="extractCssClass('img', $style)"
                        src="https://cdn.historycollection.com/wp-content/uploads/2016/06/ironside.jpg" alt="vehicles">
                    <div :class="extractCssClass('overlay', $style)"></div>
                    <span>Vehicles</span>
                </div>
                <div @click="router.push({ name: 'weapons', params: { side, id: params.id } })"
                    :class="extractCssClass('category-cards-wrapper--card', $style)">
                    <img :class="extractCssClass('img', $style)"
                        src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1BRs799_6W-orcieU4VxusGQvTZL33bsGjsN7j1cX1O-Ch2KOJVhpgTdkNVjDeg_IxkNCOAVww0lRAmj8yCwxZTC1fIk190UpMSe7ffLA5uPfVCVNLK6pbMh2TbpLPN4FPD0Zxr-184ct/s1600/pileofguns.jpg"
                        alt="weapons">
                    <div :class="extractCssClass('overlay', $style)"></div>
                    <span>Weapons</span>
                </div>
                <div @click="router.push({ name: 'battles', params: { side, id: params.id } })"
                    :class="extractCssClass('category-cards-wrapper--card', $style)">
                    <img :class="extractCssClass('img', $style)"
                        src="https://cdn.historycollection.com/wp-content/uploads/2019/06/06_800_573250455827704001560299574.2122.jpg"
                        alt="battles">
                    <div :class="extractCssClass('overlay', $style)"></div>
                    <span>Battles</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { extractCssClass } from '@/utils'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()

const { params } = useRoute()

const countryDetails = ref([])

const side = computed(() => router.currentRoute.value.name?.toString().split("-")[0])

onMounted(() => {
    fetch(`https://ww2-zakd.onrender.com/api/countries/${params.id}`)
        .then(res => res.json())
        .then(data => countryDetails.value = data)
})

</script>

<style lang="scss" module>
.content-wrapper {
    padding: 16px;

    .category-cards-wrapper {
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

            .img {
                width: 200px;
                height: 120px;
                border-radius: 9px;
                transition: transform .25s ease;
            }

            &:hover {
                cursor: pointer;

                .img {
                    transform: scale(0.9);
                }
            }

            &:hover .overlay {
                opacity: 1;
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
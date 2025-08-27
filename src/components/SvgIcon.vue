<template>
<component :is="svgImage" v-if="type === 'CUSTOM'" :alt="alt" v-bind="{ ...svgAttrs, ...$attrs }" />
</template>

<script lang="ts">
export type SvgIconProps = {
    type: "CUSTOM"
    name: string,
    alt: string,
    fixImagePadding?: boolean,
    width?: number
}
const icons: Raw<Record<string, FunctionalComponent<SVGAttributes, {}, any, {}>>> = markRaw(import.meta.glob("../assets/images/icons/*.svg", {
    query: "component",
    eager: true,
    import: "default",
}))
const iconViewPortCorrections: {[key: string]: Array<number>} = {
}
</script>

<script setup lang="ts">
import { computed } from "vue"
import { markRaw } from "vue"

import type { FunctionalComponent } from "vue"
import type { SVGAttributes } from "vue"
import type { Raw } from "vue"

defineOptions({
    inheritAttrs: false,
})
const props = defineProps<SvgIconProps>()

const svgImage = computed(() => props.type === "CUSTOM" && icons[`../assets/images/icons/${props.name}.svg`])
const viewPortCorrections = computed<string | undefined>(() => props.fixImagePadding ? iconViewPortCorrections[props.name].join(" ") : undefined)
const svgAttrs = computed(() => {
    const attrs: SVGAttributes = {}
    if (viewPortCorrections.value)
        attrs.viewBox = viewPortCorrections.value
    if (props.width) {
        attrs.width = props.width
    }
    return attrs
})
</script>

<style scoped>
</style>

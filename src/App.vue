<template>
<div class="app-wrapper">
    <RouterView />
    <section id="overlay-layer"></section>
</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { themeColors, themeColorsRgb, toKebabCase } from './utils'

onMounted(() => {
    const colorCssVars = Object.keys(themeColors).
        reduce((accumulator: Record<string, string>, colorName: string) => {
            accumulator[`--theme-${toKebabCase(colorName)}`] = themeColors[colorName as keyof typeof themeColors]
            return accumulator
        }, {})
    Object.keys(colorCssVars).forEach((varName: string) => {
        document.documentElement.style.setProperty(varName, colorCssVars[varName])
    })
    const rgbColorCssVars = Object.keys(themeColorsRgb).
        reduce((accumulator: Record<string, string>, colorName: string) => {
            accumulator[`--theme-rgb-${toKebabCase(colorName)}`] = themeColorsRgb[colorName as keyof typeof themeColorsRgb]
            return accumulator
        }, {})
    Object.keys(rgbColorCssVars).forEach((varName: string) => {
        document.documentElement.style.setProperty(varName, rgbColorCssVars[varName])
    })
})
</script>

<style scoped></style>

<template>
<ul :class="[ $style['dropdown-content__list'], 'dropdown-content__list' ]">
    <li v-for="item in items" :key="item.value as (string | number)"
        :class="{
            [$style['dropdown-content__item']]: true,
            [$style['dropdown-content__item--selected']]: highlightSelected && item.value === selectedItem,
            [$style['dropdown-content__item--icon']]: isSvgIcon(item.title),
            'dropdown-content__item': true,
            'dropdown-content__item--icon': isSvgIcon(item.title),
        }"
        @click="emit('selectItem', item.value)">
        <section v-if="item.prefixIcon !== undefined" class="dropdown-content__item-prefix-icon">
            <SvgIcon v-if="item.prefixIcon != null" v-bind="item.prefixIcon" :class="extractCssClass('dropdown-icons', $style)" />
        </section>
        <section :class="extractCssClass('dropdown-content__item-title', $style)" class="dropdown-content__item-title">
            <SvgIcon v-if="isSvgIcon(item.title)" v-bind="item.title" />
            <template v-else>
                {{ item.title ?? "&nbsp;" }}
            </template>
        </section>
        <section v-if="item.suffixIcon" class="dropdown-content__item-suffix-icon">
            <SvgIcon v-bind="item.suffixIcon" :class="extractCssClass('dropdown-icons', $style)" />
        </section>
    </li>
</ul>
</template>

<script lang="ts">
export const isSvgIcon = (obj: string | SvgIconProps): obj is SvgIconProps => typeof obj === "object"
</script>

<script lang="ts" setup generic="T extends Symbol | string | number">
import type { SelectField } from "@/components/FormDropdown.vue"

import SvgIcon, { type SvgIconProps } from "@/components/SvgIcon.vue"

import { extractCssClass } from "@/utils"

const props = defineProps<{
    items: Array<SelectField<T>>
    selectedItem: T | undefined
    cssListItemHeight: string
    cssActivatorFontSize: string
    cssPadding: string
    highlightSelected: boolean
}>()
const emit = defineEmits<{
    (e: 'selectItem', item: T): void
}>()
</script>

<style module lang="scss">
.dropdown-content__list {
    :global {
        @import "../assets/styles/variables.scss";
        @import "../assets/styles/global.scss";
        .dropdown-content__list {
            overflow-y: auto;
        }
        .dropdown-content__item {
            &-prefix-icon, &-suffix-icon {
                display: flex;
                justify-content: center;
            }
        }
    }
    flex: 1 1 auto;
    .dropdown-content__item {
        display: flex;
        align-items: center;
        justify-content: unset;
        gap: 12px;
        height: v-bind(cssListItemHeight);
        padding: v-bind(cssPadding);
        border-top: 1px solid #1D1D22;

        text-wrap: nowrap;
        font-size: v-bind(cssActivatorFontSize);
        font-weight: 400;
        font-variation-settings: 'wght' 400;
        color: var(--theme-gray);
        @extend .icon-fill--gray;
        cursor: pointer;
        &:hover {
            background-color: var(--theme-background-darker1);
            color: var(--theme-white);
            @extend .icon-fill--white;
        }
        &--selected {
            background-color: var(--theme-background-darker1);
        }
        &--icon {
            justify-content: center;
        }
    }
}
</style>

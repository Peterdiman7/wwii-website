<template>
<!-- @vue-expect-error -->
<AppDropdown ref="dropdownElement" v-model="dropdownExpanded" :content-width="contentWidth" :content-position="contentPosition" :content-position-anchor="contentPositionAnchor" :hovered="hovered"
             :class="extractCssClass({
                 'form-dropdown': true,
                 'form-dropdown--content-top': contentPosition === 'top',
                 'form-dropdown--content-bottom': contentPosition === 'bottom',
             }, $style)" class="form-dropdown"
             :content-class="[ extractCssClass({
                 'form-dropdown__content': true,
                 'form-dropdown__content--top': contentPosition === 'top',
                 'form-dropdown__content--bottom': contentPosition === 'bottom',
             }, $style), contentClass ]" :content-style="_contentStyle">
    <template #activator="{ props: activatorProps, expanded }">
        <slot name="activator" :props="activatorProps" :expanded="expanded">
            <AppButton ref="activatorEl" v-bind="activatorProps" :id="attrs.id" :variant="variant" :size="size" :radius="radius"
                       :data-label="label"
                       :class="{
                           [$style['dropdown-activator--expanded']]: dropdownExpanded,
                           'dropdown-activator--expanded': dropdownExpanded,
                           [$style['dropdown-activator']]: true,
                           'dropdown-activator': true,
                           [$style['dropdown-activator--with-label']]: label !== undefined,
                       }">
                <template #default>
                    <span :class="[ $style['dropdown-activator__content'], 'dropdown-activator__content' ]">
                        <template v-if="selectedItem != null">
                            <SvgIcon v-if="isSvgIcon(selectedItem.title)" v-bind="selectedItem.title" />
                            <template v-else>
                                <section v-if="selectedItem.prefixIcon != null" :class="[ $style['dropdown-activator__content-prefix'], 'dropdown-activator__content-prefix' ]">
                                    <SvgIcon v-bind="selectedItem.prefixIcon" :class="extractCssClass('dropdown-icons', $style)" />
                                </section>
                                <section :class="[ $style['dropdown-activator__content-title'], 'dropdown-activator__content-title' ]">
                                    {{ selectedItem.title }}
                                </section>
                                <section v-if="selectedItem.suffixIcon != null" :class="[ $style['dropdown-activator__content-suffix'], 'dropdown-activator__content-suffix' ]">
                                    <SvgIcon v-bind="selectedItem.suffixIcon" :class="extractCssClass('dropdown-icons', $style)" />
                                </section>
                            </template>
                        </template>
                    </span>
                </template>
                <template #suffix>
                    <SvgIcon type="CUSTOM" name="change_arrow_up_6" alt="arrow_icon" :width="12"
                             :class="[ $style['dropdown-activator__suffix'], 'dropdown-activator__suffix' ]" :style="{ rotate: expanded ? '0deg' : '180deg' }" />
                </template>
            </AppButton>
        </slot>
    </template>
    <template #default>
        <div ref="dropdownContentInner" :class="extractCssClass('form-dropdown__content-inner', $style)">
            <FormDropdownList v-if="!isArrayArray(items)" :items="items as Array<SelectField<T>>" :selected-item="selectedValue"
                              :highlight-selected="highlightSelected" :css-list-item-height="cssListItemHeight" :css-activator-font-size="cssActivatorFontSize" :css-padding="padding"
                              @selectItem="selectItem" />
            <FormDropdownList v-else v-for="itemsCol, idx in items" :key="idx" :items="itemsCol as Array<SelectField<T>>" :selected-item="selectedValue"
                              :highlight-selected="highlightSelected" :css-list-item-height="cssListItemHeight" :css-activator-font-size="cssActivatorFontSize" :css-padding="padding"
                              @selectItem="selectItem" />
        </div>
    </template>
</AppDropdown>
</template>

<script lang="ts">
export type SelectField<T> = {
    title: string | SvgIconProps
    value: T
    prefixIcon?: SvgIconProps | null // pass null for empty icon
    suffixIcon?: SvgIconProps | null // pass null for empty icon
}
export type FormDropdownProps<T> = {
    items: Array<SelectField<T>> | Array<Array<SelectField<T>>>
    preselectFirst?: boolean
    variant?: InstanceType<typeof AppButton>['$props']['variant']
    radius?: InstanceType<typeof AppButton>['$props']['radius']
    size?: InstanceType<typeof AppButton>['$props']['size']
    label?: string
    hovered?: boolean
    highlightSelected?: boolean
    contentWidth?: AppDropdownProps['contentWidth']
    contentPosition?: AppDropdownProps['contentPosition']
    contentPositionAnchor?: AppDropdownProps['contentPositionAnchor']
    contentClass?: ClassObject
    contentStyle?: StyleValue
    activatorWidth?: number // Denotes the width of externally passed activator which is needed to calculate border mask width. Doesn't set activator's width
    listItemHeight?: string
    activatorFontSize?: string
}
const isSvgIcon = (obj: string | SvgIconProps): obj is SvgIconProps => typeof obj === "object"
export const isArrayArray = <T extends Symbol | string | number>(arr: Array<SelectField<T>> | Array<Array<SelectField<T>>>): arr is Array<Array<SelectField<T>>> => arr.length > 0 && Array.isArray(arr[0])
</script>

<script lang="ts" setup generic="T extends Symbol | string | number">
import { computed } from "vue"
import { onBeforeMount } from "vue"
import { useAttrs } from "vue"
import { useTemplateRef } from "vue"

import { useElementSize } from "@vueuse/core"

import type { StyleValue } from "vue"
import type { SvgIconProps } from "@/components/SvgIcon.vue"

import AppButton from "@/components/AppButton.vue"
import AppDropdown, { type AppDropdownActivatorProps, type AppDropdownProps } from "@/components/AppDropdown.vue"
import FormDropdownList from "@/components/FormDropdownList.vue"
import SvgIcon from "@/components/SvgIcon.vue"

import { extractCssClass, getParentBackgroundColor, type ClassObject } from "@/utils/index"

const props = withDefaults(defineProps<FormDropdownProps<T>>(), {
    preselectFirst: true,
    variant: "outlined",
    radius: 8,
    size: "medium",
    label: undefined,
    hovered: false,
    highlightSelected: false,
    contentPosition: "bottom",
    contentPositionAnchor: "left-left",
    contentWidth: "activator",
    contentClass: undefined,
    contentStyle: undefined,
    activatorFontSize: "initial",
})
const slots = defineSlots<{
    activator: (props: { props: AppDropdownActivatorProps, expanded: boolean }) => void
}>()

const dropdownExpanded = defineModel<boolean>("expanded", {
    default: false,
})
const selectedValue = defineModel<T>("selectedItem")
const selectedItem = computed(() => selectedValue.value !== undefined ? itemsMap.value.get(selectedValue.value) : undefined)
const selectItem = (_item: T) => {
    selectedValue.value = _item
    dropdownExpanded.value = false
}

const itemsMap = computed(() => props.items.reduce((accumulator: Map<T, SelectField<T> | null>, currentValue: SelectField<T> | Array<SelectField<T>>) => {
    if (Array.isArray(currentValue)) {
        currentValue.forEach(value => {
            accumulator.set(value.value, value)
        })
    } else {
        accumulator.set(currentValue.value, currentValue)
    }
    return accumulator
}, new Map<T, SelectField<T>>()))
const attrs = useAttrs()

onBeforeMount(() => {
    if (props.preselectFirst && selectedValue.value === undefined && props.items.length > 0)
        selectedValue.value = Array.isArray(props.items[0]) ? props.items[0][0].value : props.items[0].value
})

const activatorEl = useTemplateRef("activatorEl")
const dropdownContentInnerEl = useTemplateRef("dropdownContentInner")
const activatorWidth = computed(() => props.activatorWidth ?? activatorEl.value?.width as number | undefined ?? 0) // activatorEl.value?.width is a number but TS thinks it's Ref<number, number>
const cssListItemHeight = computed(() => props.listItemHeight ?? (activatorEl.value?.height ? `${activatorEl.value.height}px` : "0"))
const cssActivatorFontSize = computed(() => props.activatorFontSize ?? activatorEl.value?.fontSize ?? "initial")
const { width: contentInnerWidth } = useElementSize(dropdownContentInnerEl, { width: 0, height: 0 }, { box: "border-box" })
// dd.medium - fs: 14px; button.medium - fs: 16px;
const padding = computed(() => {
    switch (props.size) {
        case "small":
        case "medium": return "0 12px"
        case "large": return "0 18px"
        default: return "initial"
    }
})
const borderSize = 1
const fontSize = computed(() => {
    switch (props.size) {
        case "medium": return ".875rem"
        case "small":
        case "large": return cssActivatorFontSize.value
        default: return "initial"
    }
})
// TODO: When content is narrower than activator there isn't border at the bottom of the activator where there is no content. Add it
const _contentStyle = computed(() => {
    const _activatorWidth = activatorWidth.value === 0 ? Number.MAX_VALUE : activatorWidth.value
    const _contentInnerWidth = contentInnerWidth.value === 0 ? Number.MAX_VALUE : contentInnerWidth.value
    const minWidth = Math.min(_activatorWidth - 2 * borderSize, _contentInnerWidth)
    const style: StyleValue = [ {
        '--border-size': `${borderSize}px`,
        '--border-mask-width': minWidth === Number.MAX_VALUE ? 0 : `${minWidth}px`,
        '--radius': props.radius,
        '--font-size': fontSize.value,
    } ]
    if (typeof props.contentStyle === "object" && Array.isArray(props.contentStyle))
        style.push(...props.contentStyle)
    else
        style.push(props.contentStyle)
    return style
})

// @ts-expect-error
const dropdownElement = useTemplateRef("dropdownElement")
// @ts-expect-error
const labelOuterBackgroundColorCss = computed(() => dropdownElement.value ? getParentBackgroundColor(dropdownElement.value.$el) : "transparent")
defineExpose({
    $el: computed(() => dropdownElement.value?.$el),
})
</script>

<style lang="scss" module>
@import "../assets/styles/variables.scss";
@import "../assets/styles/global.scss";
.form-dropdown {
    flex: 0 0 auto;
    @extend .font-family--clash-regular;
    font-size: v-bind(fontSize);
    color: var(--theme-text);
    &:global(.dropdown--hover) {
        .dropdown-activator {
            border-color: var(--theme-white);
            &::after {
                color: var(--theme-white);
            }
        }
    }
    .dropdown-activator {
        display: flex;
        align-items: center;
        justify-content: unset;
        gap: 10px;
        width: 100%;
        padding: v-bind(padding);
        border: calc(v-bind(borderSize) * 1px) solid var(--theme-gray-dark2);
        background-color: var(--theme-black);
        cursor: pointer !important;
        &__content {
            display: flex;
            flex: 1 1 auto;
            align-items: center;
            justify-content: unset;
            gap: 12px;
            font-weight: 400;
            font-variation-settings: 'wght' 400;
            &-prefix, &-suffix {
                display: flex;
                justify-content: center;
            }
        }
        &--with-label {
            &::before {
                content: attr(data-label);
                display: block;
                position: absolute;
                top: calc(1px * 2 * -1);
                left: calc(v-bind(radius) * 1px);
                height: 100%;
                padding: 0 1ch;
                border-top: calc(1px * 4) solid v-bind(labelOuterBackgroundColorCss);
                @extend .font-family--inter-light;
                font-size: .875rem;
                color: transparent;
                pointer-events: none;
            }
            &::after {
                content: attr(data-label);
                display: block;
                position: absolute;
                top: 0;
                left: calc(v-bind(radius) * 1px);
                padding: 0 1ch;
                @extend .font-family--inter-light;
                font-size: .75rem;
                translate: 0 -50%;
                color: var(--theme-gray-dark2);
                pointer-events: none;
            }
        }
    }
    &--content-top {
        .dropdown-activator--expanded {
            border-top: 0;
            border-radius: 0 0 calc(v-bind(radius) * 1px) calc(v-bind(radius) * 1px);
        }
    }
    &--content-bottom {
        .dropdown-activator--expanded {
            border-bottom: 0;
            border-radius: calc(v-bind(radius) * 1px) calc(v-bind(radius) * 1px) 0 0;
        }
    }
}
.form-dropdown__content {
    border: var(--border-size) solid var(--theme-gray-dark2);
    background-color: var(--theme-black);
    @extend .font-family--clash-regular;
    font-size: var(--font-size);
    &-inner {
        display: flex;
        border-radius: 0 0 calc(var(--radius) * 1px) calc(var(--radius) * 1px);
        overflow: hidden; // for item hover effect
    }
    &::after {
        content: '';
        display: block;
        position: absolute;
        width: var(--border-mask-width);
        height: 3px;
        background: var(--theme-black);
        z-index: 10;
    }
    &--top {
        border-radius: calc(var(--radius) * 1px) calc(var(--radius) * 1px) 0 0;
        &:after {
            bottom: -2px;
        }
    }
    &--bottom {
        border-radius: 0 0 calc(var(--radius) * 1px) calc(var(--radius) * 1px);
        &::after {
            top: -1px;
        }
    }
    &:global {
        &.dropdown-content--anchor-left-left {
            &:local {
                &:after {
                    left: 0;
                }
            }
        }
        &.dropdown-content--anchor-right-right {
            &:local {
                &:after {
                    right: 0;
                }
            }
        }
    }
    &:global(.dropdown-content--hover) {
        border-color: var(--theme-white);
    }
}
</style>

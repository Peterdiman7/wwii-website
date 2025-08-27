<template>
<div ref="dropdownElement" :class="pickCssClass({
    'dropdown': true,
    'dropdown--hover': mouseOver || hovered,
}, $style)" @mouseover="dropdownMouseOver = true" @mouseout="dropdownMouseOver = false">
    <slot name="activator" :props="activatorProps" :expanded="expanded" :content-hovered="contentMouseOver"></slot>
    <div ref="menuPlaceholderElement" :class="extractCssClass('dropdown-content-placeholder', $style)"></div>
    <Teleport :disabled="!expanded" to="#overlay-layer">
        <div v-if="expanded" ref="menuElement" :class="extractCssClass('dropdown-content-wrapper', $style)" :style="contentWrapperStyle">
            <div :class="[ [ extractCssClass([ {
                                 'dropdown-content': true,
                                 'dropdown-content--top': contentPosition === 'top',
                                 'dropdown-content--bottom': contentPosition === 'bottom',
                                 'dropdown-content--left': contentPosition === 'left',
                                 'dropdown-content--right': contentPosition === 'right',
                             }, `dropdown-content--anchor-${contentPositionAnchor}` ], $style),
                             [ {
                                 'dropdown-content--top': contentPosition === 'top',
                                 'dropdown-content--bottom': contentPosition === 'bottom',
                                 'dropdown-content--left': contentPosition === 'left',
                                 'dropdown-content--right': contentPosition === 'right',
                                 'dropdown-content--hover': mouseOver || hovered,
                             }, `dropdown-content--anchor-${contentPositionAnchor}` ],
                             contentClass ] ]" :style="_contentStyle" @mouseover="contentMouseOver = true" @mouseout="contentMouseOver = false">
                <slot></slot>
            </div>
        </div>
    </Teleport>
</div>
</template>

<script lang="ts">
export type AppDropdownActivatorProps = {
    onclick: () => void,
}

export type AppDropdownPositionProps = {
    contentPosition?: "top" | "bottom"
    contentPositionAnchor?: "left-left" | "center-center" | "right-right" // activator-content
} | {
    contentPosition?: "left" | "right"
    contentPositionAnchor?: "top-bottom" | "top-top" | "center-center" | "bottom-bottom" | "bottom-top" // activator-content
}
export type AppDropdownBaseProps = {
    contentWidth?: "auto" | "activator" | "parent" | "parent-full"
    hovered?: boolean
    contentClass?: ClassObject
    contentStyle?: StyleValue
}
export type AppDropdownProps = AppDropdownBaseProps & AppDropdownPositionProps

type AbsolutePosition = {
    top?: number
    bottom?: number
    left?: number
    right?: number
}
</script>

<script setup lang="ts">
import { ref } from "vue"
import { computed } from "vue"
import { onMounted } from "vue"
import { useTemplateRef } from "vue"

import { useElementSize, useParentElement } from "@vueuse/core"

import type { StyleValue } from "vue"
import type { MaybeComputedElementRef, MaybeElement } from "@vueuse/core"
import type { ClassObject } from "@/utils"

import { extractCssClass, pickCssClass } from "@/utils"

const {
    contentWidth = "auto",
    hovered = false,
    contentPosition = "bottom",
    contentPositionAnchor = "left-left",
    ...props
} = defineProps<AppDropdownProps>()
const slots = defineSlots<{
    default: () => void
    activator: (props: { props: AppDropdownActivatorProps, expanded: boolean, contentHovered: boolean }) => void
}>()
const expanded = defineModel<boolean>({
    default: false,
})
const activatorProps = ref<AppDropdownActivatorProps>({
    onclick: () => {
        expanded.value = !expanded.value
    },
})

const activatorElement = ref<HTMLElement>()
const menuPlaceholderElement = useTemplateRef("menuPlaceholderElement")
const menuElement = useTemplateRef("menuElement")
onMounted(() => {
    activatorElement.value = menuPlaceholderElement.value!.previousElementSibling as HTMLElement
    document.addEventListener("mouseup", (e) => {
        if (!activatorElement.value?.contains(e.target as Node) && !menuElement.value?.contains(e.target as Node))
            expanded.value = false
    })
})

const dropdownMouseOver = ref(false) // Actually activatorMouseOver
const contentMouseOver = ref(false)
const mouseOver = computed(() => dropdownMouseOver.value || contentMouseOver.value)

const contentWrapperPosition = ref<AbsolutePosition>({})
const setCotentWrapperPosition = () => {
    if (menuPlaceholderElement.value == null) {
        window.requestAnimationFrame(setCotentWrapperPosition)
        return
    }
    const menuPlaceholderBoundingRect = menuPlaceholderElement.value.getBoundingClientRect()
    contentWrapperPosition.value = {
        left: menuPlaceholderBoundingRect.left,
        top: menuPlaceholderBoundingRect.top,
    }
    window.requestAnimationFrame(setCotentWrapperPosition)
}
const contentWrapperStyle = computed<StyleValue>(() => {
    const position = {
        left: contentWrapperPosition.value.left ? `${contentWrapperPosition.value.left}px` : undefined,
        top: contentWrapperPosition.value.top ? `${contentWrapperPosition.value.top}px` : undefined,
    }
    return [ {
        ...position,
        '--width': `${activatorWidth.value}px`,
        '--height': `${activatorHeight.value}px`,
    } ];
})
const _contentStyle = computed<StyleValue>(() => {
    const style: StyleValue = [ {
        '--width': dropdownContentWidthCssProp.value,
    } ]
    if (typeof props.contentStyle === "object" && Array.isArray(props.contentStyle))
        style.push(...props.contentStyle)
    else
        style.push(props.contentStyle)
    return style
})
const { width: activatorWidth, height: activatorHeight } = useElementSize(activatorElement as unknown as MaybeComputedElementRef<MaybeElement>, { width: 0, height: 0 }, { box: "border-box" })
const dropdownElementRef = useTemplateRef("dropdownElement")
const parentElement = useParentElement(dropdownElementRef)
const { width: parentWidth } = useElementSize(parentElement, { width: 0, height: 0 }, { box: "border-box" })
const { width: parentContentWidth } = useElementSize(parentElement, { width: 0, height: 0 }, { box: "content-box" })
const dropdownContentWidthCssProp = computed(() => {
    switch (contentWidth) {
        case "parent":
            return `${parentContentWidth.value}px`
        case "parent-full":
            return `${parentWidth.value}px`
        case "activator": {
            return `${activatorWidth.value}px`
        }
        case "auto":
        default: return "auto"
    }
})

onMounted(() => { window.requestAnimationFrame(setCotentWrapperPosition) })

defineExpose({
    $ref: dropdownElementRef,
})
</script>

<style module lang="scss">
.dropdown {
    position: relative;
    border-radius: 10px;
}
.dropdown-content {
    position: absolute;
    width: var(--width);
    pointer-events: all;
    &-wrapper {
        display: block;
        position: absolute;
        width: var(--width);
        height: var(--height);
        pointer-events: none;
    }
    &-placeholder {
        // over the activator
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }
    &--top {
        bottom: 100%;
    }
    &--right {
        left: 100%; // positioned over right border
    }
    &--bottom {
        top: 100%; // positioned over bottom border
    }
    &--left {
        right: 100%;
    }
    &--left#{&}--anchor-center-center, &--right#{&}--anchor-center-center  {
        top: 50%;
        translate: 0 -50%;
    }
    &--top#{&}--anchor-center-center, &--bottom#{&}--anchor-center-center  {
        left: 50%;
        translate: -50% 0;
    }
    &--anchor {
        &-top-top {
            top: 0;
        }
        &-right-right {
            right: 0;
        }
        &-bottom-bottom {
            bottom: 0;
        }
        &-left-left {
            left: 0;
        }
        &-top-bottom {
            bottom: 100%;
        }
        &-bottom-top {
            top: 100%;
        }
    }
}
</style>

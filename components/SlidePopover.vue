<script setup lang="ts">
    // Imports.
    import { computed, type PropType } from "vue";
    import { type ClassValue } from "../types/layout";

    // Define props.
    const props = defineProps({
        // Backdrop effect applied to underlying slide content.
        effect: {
            type: String,
            default: "blur-darken"
        },

        // Optional explicit popover width (e.g., "60%", "36rem").
        width: {
            type: String,
            default: undefined
        },

        // Optional classes applied to `.popover-card` for clean overrides.
        cardClass: {
            type: [String, Array, Object] as PropType<ClassValue>,
            default: undefined
        }
    });

    // Resolve popover card width.
    const popoverWidth = computed(() => props.width || "auto");
</script>


<template>
    <div class="slide-popover" :data-effect="props.effect">
        <div class="popover-card" :class="props.cardClass">
            <slot />
        </div>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Centering wrapper (i.e., inherits `pointer-events` from `.slide-overlay`). */
        .slide-popover {
            position: absolute;
            inset: 0;
            z-index: 10;
            display: grid;
            place-items: center;
            padding-inline: var(--paperer-slide-inset-inline);
        }

        /* Default card styling (i.e., layered to prioritize `cardClass` classes). */
        .popover-card {
            @apply shadow-4 bg-canvas dark:bg-surface;

            width: v-bind(popoverWidth);
            max-width: 100%;

            padding: var(--paperer-popover-padding);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-card-font-size, inherit);
            line-height: var(--paperer-card-line-height, inherit);
        }
    }

    /* Enable pointer interaction only on visible popover cards. */
    .slide-popover:not(.slidev-vclick-hidden) .popover-card {
        pointer-events: auto;
    }
</style>

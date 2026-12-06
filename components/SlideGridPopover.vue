<script setup lang="ts">
    // Imports.
    import { computed, useSlots, type PropType } from "vue";
    import SlideMain from "./SlideMain.vue";
    import { type AreaClasses, type ClassValue, type RevealInput } from "../types/layout.js";

    // Define props.
    const props = defineProps({
        // Popover appearance and geometry.
        effect: { type: String, default: "blur-darken" },
        width: { type: String, default: "100%" },
        height: { type: String, default: "85%" },

        // Main layout props.
        areas: { type: Array as PropType<string[]> },
        columns: { type: [String, Array] as PropType<string | (number | string)[]> },
        reveal: { type: [Array, Object] as PropType<RevealInput> },
        headingClass: { type: [String, Array, Object] as PropType<ClassValue> },
        cardClass: { type: [String, Array, Object] as PropType<ClassValue> },
        areaClasses: { type: Object as PropType<AreaClasses> }
    });

    // Get the active slots.
    const slots = useSlots();

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = computed(() =>
        ["heading-1", "heading-2", "card-1", "card-2"].filter(
            (name) => Boolean(slots[name])
        )
    );
</script>


<template>
    <div class="slide-popover" :data-effect="props.effect">
        <SlideMain
            class="grid-popover-main"
            :areas="props.areas"
            :columns="props.columns"
            :reveal="props.reveal"
            :heading-class="props.headingClass"
            :card-class="props.cardClass"
            :area-classes="props.areaClasses"
        >
            <template v-for="name in mainSlots" #[name]>
                <slot :name="name" />
            </template>
        </SlideMain>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Grid popover geometry. */
        .slide-popover > .grid-popover-main {
            width: v-bind("props.width");
            height: v-bind("props.height");
            max-width: 100%;
            max-height: 100%;
            min-width: 0;

            /* Avoid duplicating the horizontal popover inset. */
            padding-inline: 0;
        }
    }

    /* Enable pointer interaction only on visible popover areas. */
    .slide-popover:not(.slidev-vclick-hidden) > .grid-popover-main > :deep(:is(.heading, .card):not(.slidev-vclick-hidden)) {
        pointer-events: auto;
    }
</style>

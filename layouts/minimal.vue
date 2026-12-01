<script setup lang="ts">
    // Imports.
    import { computed, useSlots, type PropType } from "vue";
    import SlideMain from "../components/SlideMain.vue";
    import { type AreaClasses, type ClassValue, type RevealInput } from "../types/layout";

    // Get active slots.
    const slots = useSlots();

    // Define props forwarded to `SlideMain`.
    const props = defineProps({
        areas: { type: Array as PropType<string[]> },
        reveal: { type: [Array, Object] as PropType<RevealInput> },
        columns: { type: [String, Array] as PropType<string | (number | string)[]> },
        cardWidth: { type: String },
        cardAlign: { type: String as PropType<"left" | "center" | "right"> },
        headingClass: { type: [String, Array, Object] as PropType<ClassValue> },
        cardClass: { type: [String, Array, Object] as PropType<ClassValue> },
        areaClasses: { type: Object as PropType<AreaClasses> }
    });

    // Forward only `SlideMain` slots (exclude `overlay` and `default`).
    const mainSlots = computed(() =>
        Object.keys(slots).filter((name) => name !== "overlay" && name !== "default")
    );
</script>


<template>
    <div class="slidev-layout layout-minimal">
        <!-- Main content. -->
        <SlideMain
            :areas="props.areas"
            :reveal="props.reveal"
            :columns="props.columns"
            :card-width="props.cardWidth"
            :card-align="props.cardAlign"
            :heading-class="props.headingClass"
            :card-class="props.cardClass"
            :area-classes="props.areaClasses"
        >
            <template v-for="name in mainSlots" #[name]>
                <slot :name="name" />
            </template>
        </SlideMain>

        <!-- Optional out-of-flow overlay. -->
        <div v-if="$slots.overlay" class="slide-overlay">
            <slot name="overlay" />
        </div>
    </div>
</template>


<style scoped>
    /* Minimal layout. */
    .layout-minimal {
        @apply font-300;

        /* Handle the padding. */
        padding-block: var(--padding-x-slide-content);

        /* Define the grid. */
        display: grid;
        grid-template-rows: minmax(0, 1fr);
        height: 100%;
    }
</style>

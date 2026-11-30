<script setup lang="ts">
    // Imports.
    import { type PropType } from "vue";
    import SlideHeader from "../components/SlideHeader.vue";
    import SlideMain from "../components/SlideMain.vue";
    import SlideFooter from "../components/SlideFooter.vue";
    import { type AreaClasses, type ClassValue, type RevealInput } from "../types/layout.js";

    // Define props.
    const props = defineProps({
        // Header title.
        slideTitle: { type: String },

        // Header subtitle.
        slideSubtitle: {
            type: [String, null] as unknown as PropType<string | null>
        },

        // Footer email.
        email: { type: String },

        // Main layout props.
        areas: { type: Array as PropType<string[]> },
        reveal: { type: [Array, Object] as PropType<RevealInput> },
        columns: { type: [String, Array] as PropType<string | (number | string)[]> },
        cardWidth: { type: String },
        cardAlign: { type: String as PropType<"left" | "center" | "right"> },
        headingClass: { type: [String, Array, Object] as PropType<ClassValue> },
        cardClass: { type: [String, Array, Object] as PropType<ClassValue> },
        areaClasses: { type: Object as PropType<AreaClasses> }
    });
</script>


<template>
    <div class="slidev-layout layout-base">
        <!-- Header. -->
        <SlideHeader
            :slide-title="props.slideTitle"
            :slide-subtitle="props.slideSubtitle"
        />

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
            <template
                v-for="name in Object.keys($slots).filter((key) => key !== 'overlay')"
                #[name]
            >
                <slot :name="name" />
            </template>
        </SlideMain>

        <!-- Footer. -->
        <SlideFooter :email="email" />

        <!-- Optional out-of-flow overlay. -->
        <div v-if="$slots.overlay" class="slide-overlay">
            <slot name="overlay" />
        </div>
    </div>
</template>


<style scoped>
    /* Content layout. */
    .layout-base {
        @apply font-300;

        /* Handle the padding. */
        padding-top: 0.8rem;
        padding-bottom: 0.25rem;

        /* Define the grid. */
        display: grid;
        grid-template-rows: auto minmax(0, 1fr) auto;
        row-gap: var(--gap-slide-rows);
        height: 100%;
    }
</style>

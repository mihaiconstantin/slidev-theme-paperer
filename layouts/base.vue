<script setup lang="ts">
    // Imports.
    import { useSlots, computed, type PropType } from "vue";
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

    // Get the active slots.
    const slots = useSlots();

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = computed(() =>
        Object.keys(slots).filter(
            // Exclude the header, `background`, `overlay`, and `default` slots.
            (name) => !["title", "subtitle", "background", "overlay", "default"].includes(name)
        )
    );
</script>


<template>
    <div class="slidev-layout layout-base">
        <!-- Optional out-of-flow background. -->
        <div v-if="$slots.background" class="slide-background">
            <slot name="background" />
        </div>

        <!-- Header. -->
        <SlideHeader
            :slide-title="props.slideTitle"
            :slide-subtitle="props.slideSubtitle"
        >
            <template v-if="$slots.title" #title>
                <slot name="title" />
            </template>

            <template v-if="$slots.subtitle" #subtitle>
                <slot name="subtitle" />
            </template>
        </SlideHeader>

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

        <!-- Footer. -->
        <SlideFooter :email="email" />

        <!-- Optional out-of-flow overlay. -->
        <div v-if="$slots.overlay" class="slide-overlay">
            <slot name="overlay" />
        </div>
    </div>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Base layout. */
        .layout-base {
            @apply font-300;

            /* Define the grid. */
            display: grid;
            grid-template-rows: auto minmax(0, 1fr) auto;
            row-gap: var(--paperer-slide-row-gap);
        }
    }

    /* Layout geometry that competes with unlayered slide styles. */
    .layout-base {
        /* Override the normalized slide padding. */
        padding-top: var(--paperer-base-padding-top);
        padding-bottom: var(--paperer-base-padding-bottom);

        /* Define the slide height. */
        height: 100%;
    }
</style>

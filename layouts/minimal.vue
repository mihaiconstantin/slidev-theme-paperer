<script setup lang="ts">
    // Imports.
    import { computed, useSlots, type PropType } from "vue";
    import SlideMain from "../components/SlideMain.vue";
    import { type AreaClasses, type ClassValue, type RevealInput } from "../types/layout";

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

    // Get active slots.
    const slots = useSlots();

    // Filter slots forwarded to `SlideMain`.
    const mainSlots = computed(() =>
        Object.keys(slots).filter(
            // Exclude the `background`, `overlay`, and `default` slots.
            (name) => !["background", "overlay", "default"].includes(name)
        )
    );
</script>


<template>
    <div class="slidev-layout layout-minimal">
        <!-- Optional out-of-flow background. -->
        <div v-if="$slots.background" class="slide-background">
            <slot name="background" />
        </div>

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
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Minimal layout. */
        .layout-minimal {
            @apply font-300;

            /* Define the grid. */
            display: grid;
            grid-template-rows: minmax(0, 1fr);
        }
    }

    /* Layout geometry that competes with unlayered slide styles. */
    .layout-minimal {
        /* Override the normalized slide padding. */
        padding-block: var(--paperer-minimal-padding-block);

        /* Define the slide height. */
        height: 100%;
    }
</style>

<script setup lang="ts">
    // Imports.
    import { computed, type PropType } from "vue";
    import Stripes from "./art/Stripes.vue";

    // Define props.
    const props = defineProps({
        // Slide title.
        slideTitle: {
            type: String,
            default: "Slide Title"
        },
        // Slide subtitle.
        slideSubtitle: {
            type: [String, null] as unknown as PropType<string | null>,
            default: "Slide Subtitle"
        }
    });

    // Determine if a subtitle needs to be shown.
    const slideSubtitle = computed(() => {
        // If the subtitle is empty or only whitespace.
        if (!props.slideSubtitle || !props.slideSubtitle.trim()) {
            // Return null to indicate no subtitle.
            return null;
        }

        // Otherwise, return the subtitle as-is.
        return props.slideSubtitle;
    });

    // Determine the font size of a title based on the subtitle presence.
    const titleFontSize = computed(() => {
        // If there is no subtitle,.
        if (!slideSubtitle.value) {
            // Use a larger font size.
            return "1.25rem";
        }

        // Otherwise, use a smaller font size.
        return "1.1rem";
    });
</script>


<template>
    <header class="header" :class="{ 'no-subtitle': !slideSubtitle }">
        <!-- Stripes art. -->
        <Stripes class="stripes stroke-surface dark:stroke-lightblue" />

        <!-- Slide title. -->
        <div class="title">{{ props.slideTitle }}</div>

        <!-- Slide subtitle. -->
        <div v-if="slideSubtitle" class="subtitle">{{ slideSubtitle }}</div>
    </header>
</template>


<style scoped>
    /* Header layout. */
    .header {
        @apply bg-header text-white dark:text-ink rounded-r-full pr-[2.5rem] shadow-1;

        display: grid;
        grid-template-columns: var(--padding-x-slide-content) minmax(0, 1fr);
        grid-template-rows: minmax(0, 2fr) minmax(0, 1fr);
        height: var(--height-slide-header);
        justify-self: start;

        box-sizing: border-box;
        width: fit-content;
        min-width: calc(50% - var(--gap-slide-columns) / 2);
        max-width: calc(100% - var(--padding-x-slide-content));

        .stripes {
            grid-column: 1;
            grid-row: 1 / -1;
            min-height: 0;
            width: 100%;
            height: 100%;
        }

        .title {
            padding-left: var(--gap-slide-rows);
            align-self: end;
            font-size: v-bind(titleFontSize);
        }

        .subtitle {
            @apply text-lightblue dark:text-muted;

            align-self: start;
            line-height: 1.1;
            font-size: 0.55rem;
        }

        &.no-subtitle {
            grid-template-rows: minmax(0, 1fr);

            .title {
                align-self: center;
            }
        }
    }
</style>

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
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Header layout. */
        .header {
            @apply bg-header text-white dark:text-ink rounded-r-full shadow-1;

            display: grid;
            grid-template-columns: var(--padding-x-slide-content) minmax(0, 1fr);
            grid-template-rows: minmax(0, 2fr) minmax(0, 1fr);
            height: var(--height-slide-header);
            justify-self: start;

            box-sizing: border-box;
            width: fit-content;
            min-width: calc(50% - var(--gap-slide-columns) / 2);
            max-width: calc(100% - var(--padding-x-slide-content));
            padding-right: var(--padding-header-right);

            .stripes {
                grid-column: 1;
                grid-row: 1 / -1;
                min-height: 0;
                width: 100%;
                height: 100%;
            }

            .title {
                padding-left: var(--padding-header-title-left);
                align-self: end;

                /* Use a smaller title font size when a subtitle is present. */
                font-size: var(--font-size-header-title);
            }

            .subtitle {
                @apply text-lightblue dark:text-muted;

                align-self: start;
                line-height: 1.1;
                font-size: var(--font-size-header-subtitle);
            }

            /* Adjust the header layout and title font size when there is no subtitle. */
            &.no-subtitle {
                grid-template-rows: minmax(0, 1fr);

                .title {
                    align-self: center;

                    /* Use a larger font size. */
                    font-size: var(--font-size-header-title-no-subtitle);
                }
            }
        }
    }
</style>

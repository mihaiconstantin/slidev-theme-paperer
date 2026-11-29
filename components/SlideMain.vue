<script setup lang="ts">
// Imports.
import { computed, type PropType } from "vue";

// Define props.
const props = defineProps({
    // Column widths (e.g., "2fr 1fr", "35% 65%", or [2, 1]).
    columns: {
        type: [String, Array] as PropType<string | (number | string)[]>,
        default: "1fr 1fr"
    }
});

// Normalize column widths into safe CSS grid tracks.
const gridColumns = computed(() => {
    // If the `cols` prop is a string that already contains `minmax`.
    if (typeof props.columns === "string" && props.columns.includes("minmax(")) {
        // Return the string as-is.
        return props.columns;
    }

    // Otherwise, normalize the `cols` prop into an array of strings.
    const tracks = (Array.isArray(props.columns)
        ? props.columns.map(String)
        : props.columns.trim().split(/\s+/)
    ).filter(Boolean);

    // If there are no tracks.
    if (!tracks.length) {
        // Return a default of two equal columns.
        return "minmax(0, 1fr) minmax(0, 1fr)";
    }

    // Process each track.
    const output = tracks
        .map((track) => {
            const value = /^\d+(\.\d+)?$/.test(track) ? `${track}fr` : track;
            return `minmax(0, ${value})`;
        })
        .join(" ");

    // Return.
    return output;
});
</script>


<template>
    <main
        class="main"
        :class="{
            'no-headings': !$slots['heading-1'] && !$slots['heading-2'],
            'single-column': !$slots['card-2'] && !$slots['heading-2']
        }"
    >
        <!-- Heading 1. -->
        <div
            v-if="$slots['heading-1']"
            class="heading"
            :class="{ 'span-all': !$slots['heading-2'] && $slots['card-2'] }"
        >
            <slot name="heading-1">Heading 1...</slot>
        </div>

        <!-- Heading 2. -->
        <div v-if="$slots['heading-2']" class="heading">
            <slot name="heading-2">Heading 2...</slot>
        </div>

        <!-- First card. -->
        <article v-if="$slots['card-1']" class="card">
            <slot name="card-1">Content...</slot>
        </article>

        <!-- Second card. -->
        <article v-if="$slots['card-2']" class="card">
            <slot name="card-2">Content...</slot>
        </article>
    </main>
</template>


<style scoped>
/* Main content layout. */
.main {
    display: grid;
    grid-template-columns: v-bind(gridColumns);
    grid-template-rows: 3rem minmax(0, 1fr);
    row-gap: var(--gap-slide-rows);
    column-gap: var(--gap-slide-columns);
    padding-inline: var(--padding-x-slide-content);
    height: 100%;
    min-height: 0;

    &.no-headings {
        grid-template-rows: minmax(0, 1fr);
    }

    &.single-column {
        grid-template-columns: minmax(0, 1fr);
    }

    .heading {
        @apply shadow-3 pl-3 dark:bg-surface;

        display: grid;
        align-items: center;

        &.span-all {
            grid-column: 1 / -1;
        }
    }

    .card {
        @apply shadow-3 p-3 dark:bg-surface;
    }
}
</style>

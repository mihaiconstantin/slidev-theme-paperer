<script setup lang="ts">
    // Imports.
    import { computed, useSlots, type PropType } from "vue";
    import { splitTracks } from "../utils/areaParser";
    import { parseReveal } from "../utils/revealParser";
    import { type AreaClasses, type ClassValue, type RevealInput } from "../types/layout";

    // Get active slots.
    const slots = useSlots();

    // Define props.
    const props = defineProps({
        // Column widths (e.g., "2fr 1fr", "35% 65%", or [2, 1]).
        columns: {
            type: [String, Array] as PropType<string | (number | string)[]>,
            default: "1fr 1fr"
        },

        // `CSS` `grid-template-areas` rows (e.g., ["h1 c2", "c1 c2"]).
        areas: {
            type: Array as PropType<string[]>,
            default: undefined
        },

        // Card width (e.g., "60%", "36rem"). By default, cards stretch to fill their track.
        cardWidth: {
            type: String,
            default: undefined
        },

        // Card horizontal alignment when `cardWidth` is set ("left", "center", or "right").
        cardAlign: {
            type: String as PropType<"left" | "center" | "right">,
            default: "center"
        },

        // Progressive area reveal order (e.g., ["h1", "c1", "h2", "c2"] or { h1: 1, c1: 2, h2: 6, c2: 7 }).
        reveal: {
            type: [Array, Object] as PropType<RevealInput>,
            default: undefined
        },

        // Optional classes applied to all headings (i.e., overriding styles).
        headingClass: {
            type: [String, Array, Object] as PropType<ClassValue>,
            default: undefined
        },

        // Optional classes applied to all cards (i.e., overriding styles).
        cardClass: {
            type: [String, Array, Object] as PropType<ClassValue>,
            default: undefined
        },

        // Optional per-area classes (e.g., { h1: "bg-darkgreen", c1: "rounded-lg" }).
        areaClasses: {
            type: Object as PropType<AreaClasses>,
            default: undefined
         }
    });

    // Resolve `grid-template-areas` rows from explicit `areas` prop or active slots.
    const resolvedAreas = computed(() => {
        // If an area is specified.
        if (props.areas?.length) {
            // Parse it and provide it.
            return props.areas
                .map((row) => row.trim().replace(/^["']|["']$/g, "").trim())
                .filter(Boolean);
        }

        // Otherwise, we start a guessing game.

        // Define logical flags based on existing slots on the slide.
        const hasH1 = Boolean(slots["heading-1"]);
        const hasH2 = Boolean(slots["heading-2"]);
        const hasC1 = Boolean(slots["card-1"]);
        const hasC2 = Boolean(slots["card-2"]);

        // Determine if the layout needs two columns.
        const isTwoCol = hasH2 || hasC2;

        // Prepare the rows array.
        const rows: string[] = [];

        // If either heading slot is used on the slide.
        if (hasH1 || hasH2) {
            // If both heading slots are used.
            if (hasH1 && hasH2) {
                // Update the grid rows.
                rows.push("h1 h2");

                //  Otherwise, if the first heading is used.
            } else if (hasH1) {
                // Update the grid rows accordingly.
                rows.push(isTwoCol ? "h1 h1" : "h1");

                // Lastly...
            } else {
                // ...use the second heading only.
                rows.push(isTwoCol ? ". h2" : "h2");
            }
        }

        // If either card is used.
        if (hasC1 || hasC2) {
            // If the slide requires both cards.
            if (hasC1 && hasC2) {
                // Push both cards to the grid rows.
                rows.push("c1 c2");

                // Otherwise, if only the first card is used.
            } else if (hasC1) {
                // Push the first card accordingly.
                rows.push(isTwoCol ? "c1 c1" : "c1");

                // Lastly...
            } else {
                // ... push the second card only, accordingly.
                rows.push(isTwoCol ? ". c2" : "c2");
            }
        }

        // Return the rows.
        return rows;
    });

    // Format resolved rows into a valid `CSS` `grid-template-areas` value.
    const gridAreas = computed(() => {
        // If the resolved areas are not.
        if (!resolvedAreas.value.length) {
            // Return a valid `CSS` grid value.
            return "none";
        }

        // Otherwise, map and return them.
        return resolvedAreas.value.map((row) => `"${row}"`).join(" ");
    });

    // Normalize column widths into safe CSS grid tracks.
    const gridColumns = computed(() => {
        // Count the columns based on the first resolved area row or fix to 1.
        const colCount =
            resolvedAreas.value[0]?.split(/\s+/).filter(Boolean).length ?? 1;

        // If there is only one column.
        if (colCount === 1) {
            // Return a single column track.
            return "minmax(0, 1fr)";
        }

        // Otherwise, normalize the `columns` prop into an array of strings.
        const tracks = (
            Array.isArray(props.columns)
                ? props.columns.map((track) => String(track).trim())
                : splitTracks(props.columns)
        ).filter(Boolean);

        // If there are no tracks.
        if (!tracks.length) {
            // Return a default of two equal columns.
            return "minmax(0, 1fr) minmax(0, 1fr)";
        }

        // Process each track.
        const output = tracks
            .map((track) => {
                // If the track is already a `CSS` function.
                if (/^(?:minmax|repeat|fit-content)\(/i.test(track)) {
                    // Return it as-is.
                    return track;
                }

                // Otherwise, if the track is a number, append `fr` to it.
                const value = /^\d+(\.\d+)?$/.test(track) ? `${track}fr` : track;

                // Prepare the track as a `CSS` `minmax()` function.
                const minmaxTrack = `minmax(0, ${value})`;

                // Return the track.
                return minmaxTrack;
            })
            .join(" ");

        // Return.
        return output;
    });

    // Derive row heights per grid row.
    const gridRows = computed(() => {
        // If there are no resolved areas.
        if (!resolvedAreas.value.length) {
            // Return a single row track.
            return "minmax(0, 1fr)";
        }

        // Otherwise, map each resolved area row to a height accordingly.
        return resolvedAreas.value
            .map((row) => {
                const tokens = row.split(/\s+/);
                const hasHeading = tokens.some(
                    (token) => token === "h1" || token === "h2"
                );

                return hasHeading
                    ? "var(--paperer-heading-row-height)"
                    : "minmax(0, 1fr)";
            })
            .join(" ");
    });

    // Resolve card width and alignment.
    const cardWidthStyle = computed(() => props.cardWidth || "auto");

    // Resolve card horizontal alignment.
    const cardJustifySelf = computed(() => {
        // If no card width is specified.
        if (!props.cardWidth) {
            // Stretch the card to fill its track.
            return "stretch";
        }

        // Otherwise, map the alignment prop to a valid `CSS` value.
        const map = { left: "start", center: "center", right: "end" } as const;

        // Return the mapped value or default to center.
        return map[props.cardAlign] ?? "center";
    });

    // Resolve `v-click` values per grid area.
    const revealMap = computed(() => parseReveal(props.reveal));
</script>


<template>
    <main class="main">
        <!-- Heading 1. -->
        <div
            v-if="$slots['heading-1']"
            v-click="revealMap.h1"
            class="heading area-h1"
            :class="[props.headingClass, props.areaClasses?.h1]"
        >
            <slot name="heading-1">Heading 1...</slot>
        </div>

        <!-- Heading 2. -->
        <div
            v-if="$slots['heading-2']"
            v-click="revealMap.h2"
            class="heading area-h2"
            :class="[props.headingClass, props.areaClasses?.h2]"
        >
            <slot name="heading-2">Heading 2...</slot>
        </div>

        <!-- First card. -->
        <article
            v-if="$slots['card-1']"
            v-click="revealMap.c1"
            class="card area-c1"
            :class="[props.cardClass, props.areaClasses?.c1]"
        >
            <slot name="card-1">Content...</slot>
        </article>

        <!-- Second card. -->
        <article
            v-if="$slots['card-2']"
            v-click="revealMap.c2"
            class="card area-c2"
            :class="[props.cardClass, props.areaClasses?.c2]"
        >
            <slot name="card-2">Content...</slot>
        </article>
    </main>
</template>


<style scoped>
    /* Component defaults (i.e., layered to allow overriding). */
    @layer components {
        /* Main content layout. */
        .main {
            display: grid;
            grid-template-areas: v-bind(gridAreas);
            grid-template-rows: v-bind(gridRows);
            grid-template-columns: v-bind(gridColumns);
            height: 100%;
            min-height: 0;

            row-gap: var(--paperer-slide-row-gap);
            column-gap: var(--paperer-slide-column-gap);
            padding-inline: var(--paperer-slide-inset-inline);

            .area-h1 {
                grid-area: h1;
            }

            .area-h2 {
                grid-area: h2;
            }

            .area-c1 {
                grid-area: c1;
            }

            .area-c2 {
                grid-area: c2;
            }
        }

        /* Heading layout and appearance. */
        .heading {
            @apply shadow-3 bg-canvas dark:bg-surface;

            display: grid;
            align-items: center;
            position: relative;

            padding-inline-start: var(--paperer-heading-padding-inline-start);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-heading-font-size);
            line-height: var(--paperer-heading-line-height, inherit);
        }

        /* Card layout and appearance. */
        .card {
            @apply shadow-3 bg-canvas dark:bg-surface;

            width: v-bind(cardWidthStyle);
            justify-self: v-bind(cardJustifySelf);
            min-height: 0;
            position: relative;

            padding: var(--paperer-card-padding);
            border-radius: var(--paperer-card-border-radius);
            font-size: var(--paperer-card-font-size, inherit);
            line-height: var(--paperer-card-line-height, inherit);
        }
    }
</style>

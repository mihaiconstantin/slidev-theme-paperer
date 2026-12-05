<script setup lang="ts">
    // Imports.
    import { computed, type CSSProperties, type PropType } from "vue";
    import { type SlideSourceCorner } from "../types/layout";
    import { normalizeOffset } from "../utils/helpers";

    // Define props.
    const props = defineProps({
        // Target corner of the containing area.
        corner: {
            type: String as PropType<SlideSourceCorner>,
            default: "bottom-right"
        },

        // Optional edge offsets (i.e., numbers in `px` or CSS length strings).
        top: {
            type: [String, Number],
            default: undefined
        },
        bottom: {
            type: [String, Number],
            default: undefined
        },
        right: {
            type: [String, Number],
            default: undefined
        },
        left: {
            type: [String, Number],
            default: undefined
        },

        // Optional hyperlink URL.
        url: {
            type: String,
            default: undefined
        },

        // Optional plain-text fallback for the default slot.
        text: {
            type: String,
            default: undefined
        }
    });

    // Resolve the edge offsets using the selected corner as the default.
    const positionStyle = computed<CSSProperties>(() => {
        // Normalize the explicit edge offsets.
        const top = normalizeOffset(props.top);
        const bottom = normalizeOffset(props.bottom);
        const right = normalizeOffset(props.right);
        const left = normalizeOffset(props.left);

        // Determine whether explicit offsets are provided for each axis.
        const hasExplicitY = top !== undefined || bottom !== undefined;
        const hasExplicitX = left !== undefined || right !== undefined;

        // Determine the vertical and horizontal sides of the selected corner.
        const corner = typeof props.corner === "string" ? props.corner : "bottom-right";
        const isTop = corner.startsWith("top-");
        const isLeft = corner.endsWith("-left");

        // Prefer explicit offsets, with fallback to the selected corner.
        return {
            top: hasExplicitY ? (top ?? "auto") : (isTop ? "0px" : "auto"),
            bottom: hasExplicitY ? (bottom ?? "auto") : (isTop ? "auto" : "0px"),
            right: hasExplicitX ? (right ?? "auto") : (isLeft ? "auto" : "0px"),
            left: hasExplicitX ? (left ?? "auto") : (isLeft ? "0px" : "auto")
        };
    });

    // Normalize the optional hyperlink URL.
    const resolvedUrl = computed(() => {
        return props.url?.trim() || undefined;
    });
</script>


<template>
    <div class="slide-source" :style="positionStyle">
        <!-- Hyperlinked source. -->
        <a
            v-if="resolvedUrl"
            class="source-link"
            :href="resolvedUrl"
            target="_blank"
            rel="noopener noreferrer"
        >
            <slot>{{ props.text }}</slot>
        </a>

        <!-- Plain-text source. -->
        <span v-else class="source-text">
            <slot>{{ props.text }}</slot>
        </span>
    </div>
</template>


<style scoped>
    /* Default source styling (i.e., layered to allow overriding). */
    @layer components {
        .slide-source {
            font-size: var(--font-size-source);
            font-weight: 300;
            color: var(--color-muted);
            line-height: normal;
            padding-inline: 0.25rem;
            padding-block: 0.125rem;
            max-width: 100%;
            z-index: 1;
        }
    }

    /* Out-of-flow positioning relative to the containing area. */
    .slide-source {
        position: absolute;
    }

    /* Override the default `slidev` hyperlink styles. */
    .source-link,
    .source-link:hover,
    .source-link:focus {
        border-bottom: var(--slide-source-link-border-bottom, none);
        text-decoration: var(--slide-source-link-text-decoration, none);
    }
</style>

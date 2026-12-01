<script setup lang="ts">
    // Imports.
    import { handleBackground } from "@slidev/client";
    import { computed } from "vue";
    import Pulse from "../components/art/Pulse.vue";

    // Props.
    const props = defineProps({
        // Background image prop.
        background: {
            type: String,
            default: undefined
        },

        // Logo image prop.
        logo: {
            type: String,
            default: undefined
        },

        // Logo alt text prop.
        logoAlt: {
            type: String,
            default: undefined
        }
    });

    // Computed style for the background.
    const style = computed(() => {
        // Destructure the text color from the background.
        const { color, ...bg } = handleBackground(props.background);

        // Return only the background style.
        return bg;
    });
</script>


<template>
    <div class="slidev-layout layout-intro h-full flex flex-col pb-5" :style="style">
        <!-- Header. -->
        <header class="my-auto text-center">
            <slot />
        </header>

        <!-- Details. -->
        <section class="text-right space-y-1 mb-10">
            <slot name="author" />
            <slot name="contact" />
        </section>

        <!-- Footer -->
        <footer class="self-center">
            <Pulse :duration="5" :scale="1.05">
                <img
                    :src="props.logo"
                    :alt="props.logoAlt"
                    draggable="false"
                    class="logo-color-animation w-33 select-none"
                />
            </Pulse>
        </footer>
    </div>
</template>


<style scoped>
    .layout-intro {
        padding-inline: 3.5rem;
    }

    .layout-intro :deep(h1) {
        font-size: 3rem;
        line-height: 4.25rem;
        font-weight: 200;
        margin-bottom: 0;
    }

    .layout-intro section :deep(p) {
        margin: 0;
        font-weight: 300;

        &:nth-of-type(1) {
            font-size: medium;
        }

        &:nth-of-type(2) {
            color: var(--color-darkblue);
            font-weight: 200;
            font-size: 0.75rem;
            text-decoration: none;
        }
    }

    /* Animate the logo colors in dark mode. */
    html.dark .logo-color-animation {
        opacity: 0.75;
        animation: logo-color-animation 5s cubic-bezier(0.45, 0.05, 0.55, 0.95)
            infinite;
    }

    /* Define the dark-mode color animation. */
    @keyframes logo-color-animation {
        0%,
        100% {
            filter: brightness(0) invert(1) hue-rotate(0deg);
        }

        50% {
            filter: brightness(0.8) invert(1) hue-rotate(180deg);
        }
    }

    /* Respect reduced-motion preferences. */
    @media (prefers-reduced-motion: reduce) {
        .logo-color-animation {
            animation: none;
        }
    }
</style>

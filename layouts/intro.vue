<script setup lang="ts">
    // Imports.
    import { handleBackground } from "@slidev/client";
    import { computed } from "vue";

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
    <div class="slidev-layout intro h-full flex flex-col pb-5" :style="style">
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
            <!-- <img :src="logo" alt="Tilburg University" class="w-33 dark:invert dark:hue-rotate-180" /> -->
            <img
                :src="props.logo"
                :alt="props.logoAlt"
                draggable="false"
                class="w-33 select-none dark:brightness-0 dark:invert dark:opacity-75 dark:hue-rotate-0 transition duration-500 ease-out hover:scale-105 hover:dark:hue-rotate-180 hover:dark:brightness-80 active:scale-95"
            />
        </footer>
    </div>
</template>


<style scoped>
.intro {
    padding-inline: 3.5rem;
}

.intro :deep(h1) {
    font-size: 3rem;
    line-height: 4.25rem;
    font-weight: 200;
    margin-bottom: 0;
}

.intro section :deep(p) {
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

.intro :deep(a[href^="mailto:"]) {
    border-bottom: 0;
}
</style>

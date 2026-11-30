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
    <div class="slidev-layout layout-cover h-full flex flex-col" :style="style">
        <!-- Header. -->
        <header class="br my-auto text-center">
            <slot />
        </header>
    </div>
</template>


<style scoped>
.layout-cover {
    padding-inline: 3.5rem;
}

.layout-cover :deep(h1) {
    font-size: 3rem;
    line-height: 4.25rem;
    font-weight: 200;
    margin-bottom: 0;
}
</style>

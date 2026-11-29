// Imports.
import type { ShikiSetupReturn } from "@slidev/types";
import { defineShikiSetup } from "@slidev/types";


// Define the `Shiki` setup.
export default defineShikiSetup((): ShikiSetupReturn => {
    return {
        themes: {
            dark: "vitesse-dark",
            light: "vitesse-light",
        },
    }
})

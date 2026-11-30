// Valid grid area names for `SlideMain`.
export type SlideMainArea = "h1" | "h2" | "c1" | "c2";

// Normalized `v-click` binding value per area (`false` disables click animation).
export type RevealClickValue = false | number | [number, number];

// Allowed frontmatter shapes for the `reveal` prop.
export type RevealInput =
    | string[]
    | Partial<Record<SlideMainArea, RevealClickValue | null>>;

// Resolved `v-click` binding map for all four areas.
export type RevealMap = Record<SlideMainArea, RevealClickValue>;

// List of supported grid areas.
const SLIDE_MAIN_AREAS: readonly SlideMainArea[] = ["h1", "h2", "c1", "c2"];

// Check whether a token is a valid `SlideMain` area.
const isSlideMainArea = (token: string): token is SlideMainArea =>
    (SLIDE_MAIN_AREAS as readonly string[]).includes(token);

// Normalize the `reveal` prop (array or object) into a `v-click` map per area.
export const parseReveal = (input?: RevealInput): RevealMap => {
    // Default all areas to `false` (visible immediately at click 0).
    const map: RevealMap = {
        h1: false,
        h2: false,
        c1: false,
        c2: false
    };

    // If no reveal configuration is provided.
    if (!input) {
        // Return defaults.
        return map;
    }

    // Handle ordered step arrays (e.g., ["h1", "c1", "h2 c2"] or with "." spacers).
    if (Array.isArray(input)) {
        input.forEach((entry, index) => {
            const step = index + 1;
            const tokens = String(entry).trim().split(/\s+/).filter(Boolean);

            // For each token.
            for (const token of tokens) {
                // If it's a skip.
                if (token === ".") {
                    continue;
                }

                // Otherwise.
                if (isSlideMainArea(token)) {
                    // Register it.
                    map[token] = step;
                }
            }
        });

        // Return the map.
        return map;
    }

    // Handle explicit area-to-click maps (e.g., { h1: 1, c1: 2, h2: 6, c2: [7, 9] }).
    for (const area of SLIDE_MAIN_AREAS) {
        const value = input[area];

        if (value === undefined || value === null || value === false) {
            continue;
        }

        // Accept positive click numbers; treat `0` or negative values as `false`.
        if (typeof value === "number") {
            if (Number.isFinite(value) && value >= 1) {
                map[area] = value;
            }
            continue;
        }

        // Accept `[enter, leave]` tuples supported natively by Slidev `v-click`.
        if (Array.isArray(value) && value.length === 2) {
            const [enter, leave] = value;
            if (Number.isFinite(enter) && Number.isFinite(leave)) {
                map[area] = [enter, leave];
            }
        }
    }

    return map;
};

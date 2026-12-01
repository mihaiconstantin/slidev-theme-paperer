// Normalize numeric offsets to `px` and trim `CSS` length strings.
export const normalizeOffset = (value?: string | number): string | undefined => {
    // If a numeric offset is provided.
    if (typeof value === "number") {
        // Accept only finite numbers.
        return Number.isFinite(value) ? `${value}px` : undefined;
    }

    // Otherwise, trim the string or `undefined`.
    return value?.trim() || undefined;
};

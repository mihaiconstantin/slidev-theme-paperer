// Split a `CSS` track list on whitespace outside of parentheses.
export const splitTracks = (input: string): string[] => {
    // Initialize the parsed tracks, current track, and parenthesis depth.
    const result: string[] = [];
    let current = "";
    let depth = 0;

    // Iterate over each character in the trimmed input.
    for (const ch of input.trim()) {
        if (ch === "(") {
            // Track nested parentheses within `CSS` functions.
            depth++;
            current += ch;
        } else if (ch === ")") {
            // Decrease the depth without allowing negative values.
            depth = Math.max(0, depth - 1);
            current += ch;
        } else if (/\s/.test(ch) && depth === 0) {
            // Split only on whitespace outside of parentheses.
            if (current) {
                result.push(current);
                current = "";
            }
        } else {
            // Preserve all other characters in the current track.
            current += ch;
        }
    }

    // Include the final track if it is not empty.
    if (current) {
        result.push(current);
    }

    // Return the parsed tracks.
    return result;
};

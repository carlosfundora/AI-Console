/**
 * Escapes special characters for use in HTML to prevent XSS.
 * @param unsafe The raw string to escape.
 * @returns The escaped HTML string.
 */
export const escapeHtml = (unsafe: string): string => {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
};

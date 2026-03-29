/**
 * Resolves a file URL.
 * Ensures relative paths are root-relative.
 */
export function resolveUrl(url: string | null | undefined): string {
    if (!url) return '';

    // If it's already an absolute URL (Supabase storage or other) or a Data URL, return as-is
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
        // Safety: if it's an absolute localhost URL, convert it to relative 
        // so it uses the current device's access point (proxy)
        if (url.includes('localhost:3001/uploads/')) {
            return '/uploads/' + url.split('/uploads/')[1];
        }
        return url;
    }

    // Ensure the relative path starts with /
    return url.startsWith('/') ? url : `/${url}`;
}

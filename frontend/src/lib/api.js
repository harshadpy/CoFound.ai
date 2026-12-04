/**
 * CoFound.ai API Client & Base URL Resolver
 * 
 * Automatically resolves the backend API origin:
 * 1. Explicit import.meta.env.VITE_API_URL (if provided during build or runtime)
 * 2. Otherwise defaults to empty string (same-origin requests for unified Render/Docker deploys,
 *    or proxied via Vite dev server / Netlify / Vercel rewrites)
 */

export function getApiBaseUrl() {
    if (import.meta.env.VITE_API_URL) {
        return import.meta.env.VITE_API_URL.replace(/\/+$/, '');
    }
    return '';
}

export function apiUrl(path) {
    const base = getApiBaseUrl();
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${base}${cleanPath}`;
}

export async function safeFetchJson(url, options = {}) {
    const response = await fetch(url, options);
    const text = await response.text();
    let data = {};
    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = { detail: text };
        }
    }
    return { response, data, ok: response.ok, status: response.status };
}

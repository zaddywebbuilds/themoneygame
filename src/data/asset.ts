/** Prefixes a file in public/ with the site's base path, so the page works at a domain root (Vercel)
 *  and under a sub-path such as /themoneygame/ (GitHub Pages). Set BASE_PATH when building for a sub-path. */
export const asset = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

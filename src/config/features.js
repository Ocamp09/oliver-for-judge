/**
 * Feature flags — single source of truth.
 *
 * `events` controls the "Upcoming Events" page, its nav/footer links,
 * and the home-page CTA button.
 *
 * Behavior:
 *  - Dev server (`npm run dev`): ON (via .env.development)
 *  - Production build (`npm run build`): OFF (via .env.production)
 *  - Force-enable in a production build:
 *      $env:VITE_FEATURE_EVENTS = 'true'; npm run build
 *    (process env takes precedence over the .env files)
 */
export const FEATURES = {
  events:
    import.meta.env.VITE_FEATURE_EVENTS === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_FEATURE_EVENTS !== 'false'),
}

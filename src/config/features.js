/**
 * Feature flags — single source of truth.
 *
 * `events` controls the "Upcoming Events" page, its nav/footer links,
 * and the home-page CTA button.
 *
 * Behavior:
 *  - ON by default in both dev and production builds.
 *  - To temporarily hide it (e.g. between events), set
 *    VITE_FEATURE_EVENTS=false in the matching .env file (or in the
 *    environment, which takes precedence over the .env files).
 */
export const FEATURES = {
  events: import.meta.env.VITE_FEATURE_EVENTS !== 'false',
}

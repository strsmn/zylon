/**
 * getAnalyticsData for the /erp/analytics page.
 *
 * RECOVERED from deployed module `actions-rgaKXZc1.js` (registered as
 * `eacbcf0149fb#getAnalyticsData`). The deployed copy duplicated the GA4
 * Data API implementation that also ships as `src/lib/analytics.js`
 * (`f34b89fd6160#getAnalyticsData`, used by the /erp dashboard); this
 * rewrite deduplicates by re-exporting the shared implementation.
 *
 * Original path: src/app/erp/(dashboard)/analytics/actions.ts
 */
"use server";

export { getAnalyticsData } from "@/lib/analytics";

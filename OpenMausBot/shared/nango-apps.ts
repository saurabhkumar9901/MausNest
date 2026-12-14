/**
 * Nango apps share the connected-apps grid with Composio's, so their entries carry a prefix: an integration id such as
 * `slack` is also a Composio toolkit slug, and the two must never address each other's connections.
 */
export const NANGO_SLUG_PREFIX = "nango:";

export function nangoSlug(integrationId: string): string {
  return `${NANGO_SLUG_PREFIX}${integrationId}`;
}

/** The integration id behind a grid entry, or null for an entry that is not Nango's. */
export function nangoIntegrationId(slug: string): string | null {
  return slug.startsWith(NANGO_SLUG_PREFIX) ? slug.slice(NANGO_SLUG_PREFIX.length) || null : null;
}

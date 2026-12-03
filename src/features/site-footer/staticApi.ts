// Read-only access to public reference data on https://apps-api.therama.dev.

const APPS_API_URL = (
  (import.meta.env["VITE_APPS_API_URL"] as string | undefined) ?? "https://apps-api.therama.dev"
).replace(/\/$/, "");

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  label: string;
  created_at: string;
}

interface SocialLinkRow {
  id: string;
  platform: string;
  url: string;
  display_name: string;
  created_at: string;
}

/** Active social links from apps-api.therama.dev, in display order. */
export async function getSocialLinks(): Promise<SocialLink[]> {
  const response = await fetch(`${APPS_API_URL}/v1/social-links`);
  if (!response.ok) {
    throw new Error(`API error (social-links): ${response.status} ${response.statusText}`);
  }
  const rows = (await response.json()) as SocialLinkRow[];
  return rows
    .filter((row) => /^https?:\/\//i.test(row.url))
    .map((row) => ({
      id: row.id,
      platform: row.platform,
      url: row.url,
      label: row.display_name,
      created_at: row.created_at,
    }));
}

/** Profile details shown in the footer; mirrors apps.therama.dev's local profile. */
export const PROFILE = {
  name: "Markdown AI Workspace",
  owner: "therama.dev",
  website: "https://therama.dev",
} as const;

/** Query keys for the shared footer data. */
export const siteFooterQueryKeys = {
  socialLinks: ["static", "social-links"] as const,
};

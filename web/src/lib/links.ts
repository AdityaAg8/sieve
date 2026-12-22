/**
 * Outbound destinations.
 *
 * The repository is public, so the source, the datasheet and the model card template have real
 * defaults. A `NEXT_PUBLIC_*` variable overrides each. Anything without a destination (the
 * write-up, until one exists) is left out rather than shown as a placeholder.
 */
export type Destination = { label: string; href: string };

const env = (value: string | undefined): string | null => (value && value.length > 0 ? value : null);

const REPO = env(process.env.NEXT_PUBLIC_REPO_URL) ?? "https://github.com/AdityaAg8/sieve";

export const links = {
  repo: REPO,
  writeup: env(process.env.NEXT_PUBLIC_WRITEUP_URL),
  dataset: env(process.env.NEXT_PUBLIC_DATASET_URL) ?? `${REPO}/blob/main/bench/datasheet.md`,
  models: env(process.env.NEXT_PUBLIC_MODEL_URL) ?? `${REPO}/blob/main/sieve/model/card.md`,
} as const;

export const footerDestinations: Destination[] = [
  { label: "Source code", href: links.repo },
  ...(links.writeup ? [{ label: "Write-up", href: links.writeup }] : []),
  { label: "Datasheet", href: links.dataset },
  { label: "Model card template", href: links.models },
];

/**
 * The OWASP MCP Top 10 project page. The list is in beta and has no stable per-entry anchor,
 * so every chip links to the project page itself rather than to a guessed fragment; the entry
 * is identified by the chip's own accessible name.
 */
export const OWASP_MCP_TOP_10 = "https://owasp.org/www-project-mcp-top-10/";

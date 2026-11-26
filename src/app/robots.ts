import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Search and AI answer engines are welcome: the site is a public company profile that should be found and
 * quoted. A crawler with its own group ignores the "*" group, so the AI agents are named explicitly (and
 * the intent is visible in the file) instead of relying on the wildcard alone.
 */
const aiAgents = [
  // OpenAI: training crawler, search index and the agent that fetches pages for a user's prompt.
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Opt-in tokens for Gemini / Apple Intelligence training and grounding (they do not crawl on their own).
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAgents, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

const baseUrl = "https://www.amastenumah.com";

const bots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...bots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

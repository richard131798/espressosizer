# EspressoSizer

Size your home espresso machine, boiler architecture, and flat vs conical burr grinder by daily lattes, heat-up time, roast, and 5-year TCO.

**Live Web App:** [https://espressosizer.com/](https://espressosizer.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://espressosizer.com/mcp` (server card: `https://espressosizer.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://espressosizer.com/

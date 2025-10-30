# 🚀 BrainSAIT Edustation - Cloudflare Deployment Guide

## Overview

This guide explains how to deploy BrainSAIT Edustation to Cloudflare Pages and Workers.

---

## Prerequisites

1. **Cloudflare Account**: [Sign up](https://dash.cloudflare.com/sign-up)
2. **Wrangler CLI**: Cloudflare's deployment tool
3. **GitHub Account**: For automatic deployments
4. **API Keys**: OpenAI, Anthropic, or Ollama

---

## Option 1: Deploy via Cloudflare Dashboard (Recommended)

### Step 1: Connect GitHub Repository

1. Go to [Cloudflare Pages](https://dash.cloudflare.com/pages)
2. Click **Create a project**
3. Connect your GitHub account
4. Select the `edustation` repository
5. Configure build settings:
   - **Framework preset**: Vite
   - **Build command**: `yarn build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`

### Step 2: Configure Environment Variables

Add these environment variables in Cloudflare dashboard:

```bash
# AI Provider Configuration
VITE_AI_PROVIDER=openai
VITE_AI_MODEL=gpt-4
VITE_AI_API_KEY=your-api-key-here

# OpenAI (if using OpenAI)
OPENAI_API_KEY=sk-your-openai-api-key

# Anthropic (if using Claude)
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key

# Application Settings
VITE_APP_NAME=BrainSAIT Edustation
VITE_APP_URL=https://edustation.brainsait.com

# Optional: Analytics
VITE_ANALYTICS_ID=your-analytics-id
VITE_SENTRY_DSN=your-sentry-dsn
```

### Step 3: Deploy

1. Click **Save and Deploy**
2. Wait for the build to complete (2-5 minutes)
3. Your site will be available at: `https://edustation-xxx.pages.dev`

### Step 4: Custom Domain

1. Go to **Custom domains** tab
2. Click **Set up a custom domain**
3. Enter: `edustation.brainsait.com`
4. Follow DNS configuration instructions
5. Wait for SSL certificate provisioning (5-10 minutes)

---

## Option 2: Deploy via Wrangler CLI

### Step 1: Install Wrangler

```bash
npm install -g wrangler

# Or with yarn
yarn global add wrangler
```

### Step 2: Authenticate

```bash
wrangler login
```

This opens a browser window to authorize Wrangler with your Cloudflare account.

### Step 3: Create KV Namespace (for data storage)

```bash
# Production KV namespace
wrangler kv:namespace create "EDUSTATION_KV"

# Preview/staging KV namespace
wrangler kv:namespace create "EDUSTATION_KV" --preview
```

Copy the namespace IDs and update `wrangler.toml`:

```toml
[[kv_namespaces]]
binding = "EDUSTATION_KV"
id = "abc123..." # Replace with your production KV ID
preview_id = "xyz789..." # Replace with your preview KV ID
```

### Step 4: Set Environment Variables (Secrets)

```bash
# Set AI API key
wrangler pages secret put VITE_AI_API_KEY

# Set OpenAI key (if using)
wrangler pages secret put OPENAI_API_KEY

# Set Anthropic key (if using)
wrangler pages secret put ANTHROPIC_API_KEY
```

### Step 5: Deploy

```bash
# Build the project
yarn build

# Deploy to Cloudflare Pages
wrangler pages deploy dist --project-name=brainsait-edustation

# Or use the npm script (add to package.json):
yarn deploy
```

---

## Post-Deployment Configuration

### 1. Enable Web Analytics

1. Go to your Cloudflare Pages project
2. Click **Web Analytics** tab
3. Enable analytics
4. Add the beacon script (automatic with Cloudflare)

### 2. Configure Security Headers

Already configured in `_headers` file:
- ✅ X-Frame-Options: DENY
- ✅ Content-Security-Policy
- ✅ X-Content-Type-Options
- ✅ Referrer-Policy

### 3. Set up Preview Deployments

Cloudflare automatically creates preview deployments for:
- Every push to non-production branches
- Pull requests
- Access at: `https://[commit-hash].edustation-xxx.pages.dev`

### 4. Configure DNS

Add these DNS records in Cloudflare:

```
Type  | Name       | Content                    | Proxy
------|------------|----------------------------|-------
CNAME | edustation | edustation-xxx.pages.dev  | Yes
CNAME | www        | edustation-xxx.pages.dev  | Yes
```

---

## Cloudflare Workers API (Optional - Future Enhancement)

For server-side AI processing and API endpoints:

### Create Worker

```bash
wrangler init edustation-api
cd edustation-api
```

### Example Worker (`edustation-api/src/index.ts`):

```typescript
export interface Env {
  OPENAI_API_KEY: string
  EDUSTATION_KV: KVNamespace
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
    
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders })
    }
    
    // AI Chat endpoint
    if (url.pathname === '/api/chat') {
      const { message } = await request.json() as { message: string }
      
      // Call OpenAI API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: message }],
        }),
      })
      
      const data = await response.json()
      
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }
    
    return new Response('Not found', { status: 404 })
  },
}
```

### Deploy Worker

```bash
wrangler deploy
```

### Connect to Pages

Update `wrangler.toml` to route API calls:

```toml
[[routes]]
pattern = "edustation.brainsait.com/api/*"
zone_name = "brainsait.com"
```

---

## Monitoring & Analytics

### 1. Cloudflare Analytics

- Go to **Analytics** tab in dashboard
- View:
  - Page views
  - Unique visitors
  - Top pages
  - Geography
  - Performance metrics

### 2. Error Tracking with Sentry

Add to `src/main.tsx`:

```typescript
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
  integrations: [
    new Sentry.BrowserTracing(),
    new Sentry.Replay(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
})
```

### 3. Performance Monitoring

Cloudflare automatically provides:
- Core Web Vitals
- Time to First Byte (TTFB)
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)

---

## CI/CD with GitHub Actions

### Automatic Deployments

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'yarn'
      
      - name: Install dependencies
        run: yarn install --frozen-lockfile
      
      - name: Build
        run: yarn build
        env:
          VITE_AI_PROVIDER: ${{ secrets.VITE_AI_PROVIDER }}
          VITE_AI_API_KEY: ${{ secrets.VITE_AI_API_KEY }}
      
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: brainsait-edustation
          directory: dist
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

### Required GitHub Secrets

Add these in **Settings** → **Secrets and variables** → **Actions**:

- `CLOUDFLARE_API_TOKEN`: From Cloudflare dashboard
- `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare account ID
- `VITE_AI_PROVIDER`: openai, anthropic, or ollama
- `VITE_AI_API_KEY`: Your AI provider API key

---

## Rollback Strategy

### Option 1: Via Dashboard

1. Go to **Deployments** tab
2. Find a previous successful deployment
3. Click **⋯** menu → **Rollback to this deployment**

### Option 2: Via Git

```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or rollback to specific commit
git reset --hard <commit-hash>
git push --force origin main
```

---

## Performance Optimization

### Already Implemented ✅

1. **Code Splitting**: Vendor chunks separated
2. **Minification**: Terser enabled
3. **Tree Shaking**: Unused code removed
4. **Asset Caching**: 1-year cache for static assets
5. **Gzip Compression**: Automatic via Cloudflare
6. **CDN**: Global edge network

### Bundle Size Analysis

```bash
# Add to package.json
"analyze": "vite build --mode analyze"

# Install plugin
yarn add -D rollup-plugin-visualizer

# Run analysis
yarn analyze
```

Current bundle sizes:
- ✅ **CSS**: 71.38 KB (gzipped)
- ✅ **JS Total**: ~189 KB (gzipped)
- ✅ **Icons**: 31.29 KB (gzipped)
- ✅ **Total**: ~260 KB (gzipped)

---

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules dist yarn.lock
yarn install
yarn build
```

### Environment Variables Not Working

- Ensure variables start with `VITE_` for client-side access
- Redeploy after adding new variables
- Check Cloudflare dashboard for typos

### 404 on Routes

- Ensure `_redirects` file is in `dist` folder
- SPA fallback should redirect to `/index.html`

### Slow Initial Load

- Enable Cloudflare CDN proxying
- Use Cloudflare Images for image optimization
- Consider lazy loading routes

---

## Cost Estimation

### Cloudflare Pages (Free Tier)

- ✅ Unlimited requests
- ✅ Unlimited bandwidth
- ✅ 500 builds/month
- ✅ 1 concurrent build

### Cloudflare Workers (Free Tier)

- ✅ 100,000 requests/day
- ✅ 10ms CPU time/request

### Cloudflare KV (Free Tier)

- ✅ 100,000 reads/day
- ✅ 1,000 writes/day
- ✅ 1 GB storage

### Estimated Monthly Cost

- **Free tier**: $0/month (sufficient for MVP)
- **Pro tier**: $20/month (recommended for production)
  - Unlimited everything
  - Priority support
  - Advanced analytics

---

## Next Steps

1. ✅ Deploy to staging
2. ✅ Test all features
3. ✅ Configure custom domain
4. ✅ Set up monitoring
5. ✅ Enable error tracking
6. ✅ Deploy to production
7. ⬜ Set up automated backups
8. ⬜ Configure rate limiting
9. ⬜ Add load testing
10. ⬜ Plan scaling strategy

---

## Support & Resources

- **Cloudflare Docs**: https://developers.cloudflare.com/pages/
- **Wrangler Docs**: https://developers.cloudflare.com/workers/wrangler/
- **Community**: https://community.cloudflare.com/
- **Status Page**: https://www.cloudflarestatus.com/

---

**BrainSAIT Edustation**  
*From Learning to Empowerment* | *من التعليم إلى التمكين*

**Last Updated**: October 30, 2024  
**Version**: 1.0.0

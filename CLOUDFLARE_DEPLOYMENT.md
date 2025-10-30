# 🚀 Cloudflare Pages Deployment Guide - Ajyal International School

## Quick Start Deployment

### Prerequisites
- Cloudflare account (free tier works)
- GitHub account with your repository
- API keys for AI providers (OpenAI/Anthropic)

---

## Method 1: Cloudflare Dashboard (Recommended for Ajyal)

### Step 1: Connect GitHub Repository

1. Visit [Cloudflare Pages Dashboard](https://dash.cloudflare.com/pages)
2. Click **"Create a project"**
3. Select **"Connect to Git"**
4. Authorize Cloudflare to access your GitHub
5. Select repository: `Fadil369/edustation`
6. Select branch: `ajyal-customization`

### Step 2: Configure Build Settings

```yaml
Framework preset: Vite
Build command: yarn build
Build output directory: dist
Root directory: /
Node version: 20.18.0
```

### Step 3: Add Environment Variables

Go to **Settings > Environment Variables** and add:

#### Production Environment Variables

```bash
# Application Configuration
VITE_APP_NAME=Ajyal EduFlow
VITE_APP_URL=https://eduflow.ajyal.edu.sa

# AI Provider (choose one)
VITE_AI_PROVIDER=openai
VITE_AI_MODEL=gpt-4
VITE_AI_API_KEY=sk-proj-your-openai-key-here

# Alternative: Anthropic Claude
# VITE_AI_PROVIDER=anthropic
# VITE_AI_MODEL=claude-3-sonnet-20240229
# ANTHROPIC_API_KEY=sk-ant-your-key-here

# School Information
VITE_SCHOOL_NAME=Ajyal Althoraya International School
VITE_SCHOOL_CONTACT_PHONE=+966501961908
VITE_SCHOOL_CONTACT_EMAIL=info@ajyal.edu.sa
```

### Step 4: Deploy

1. Click **"Save and Deploy"**
2. Cloudflare will build and deploy automatically
3. Your site will be live at: `https://edustation-ajyal.pages.dev`

### Step 5: Custom Domain (Optional)

1. Go to **Custom domains** tab
2. Click **"Set up a custom domain"**
3. Enter: `eduflow.ajyal.edu.sa`
4. Follow DNS configuration instructions
5. Wait for SSL certificate (automatic, ~5 minutes)

---

## Method 2: Wrangler CLI (Advanced)

### Installation

```bash
# Install Wrangler globally
npm install -g wrangler

# Login to Cloudflare
wrangler login
```

### Deploy Commands

```bash
# Deploy to production
wrangler pages deploy dist --project-name=edustation-ajyal

# Deploy to preview
wrangler pages deploy dist --project-name=edustation-ajyal --branch=preview
```

---

## Environment Configuration Files

### Create `.env.production` (for local testing)

```bash
# Copy from example
cp .env.example .env.production

# Edit with production values
VITE_APP_NAME=Ajyal EduFlow
VITE_APP_URL=https://eduflow.ajyal.edu.sa
VITE_AI_PROVIDER=openai
VITE_AI_MODEL=gpt-4
VITE_AI_API_KEY=your-key-here
```

### Test Production Build Locally

```bash
# Build for production
yarn build

# Preview production build
yarn preview

# Visit http://localhost:4173
```

---

## Post-Deployment Checklist

### ✅ Verify Functionality

1. **Landing Page**
   - [ ] School branding displays correctly
   - [ ] Language toggle works (English ↔ Arabic)
   - [ ] "Enter the Platform" button works
   - [ ] Contact information displays

2. **Role Selection**
   - [ ] Student, Teacher, Admin options display
   - [ ] Role selection navigates to dashboard

3. **Dashboards**
   - [ ] Student dashboard loads
   - [ ] Teacher dashboard loads
   - [ ] Admin dashboard loads
   - [ ] AI features work (if API keys configured)

4. **Performance**
   - [ ] Page loads under 3 seconds
   - [ ] No console errors
   - [ ] Mobile responsive

### ✅ Security Headers

Verify in browser DevTools (Network tab):

```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

### ✅ SEO & Meta Tags

Check in page source:

```html
<title>Ajyal EduFlow - BrainSAIT</title>
<meta name="description" content="AI-Powered Learning Platform">
```

---

## Continuous Deployment

### Automatic Deployments

Once connected to GitHub:
- **Production**: Pushes to `ajyal-customization` branch
- **Preview**: Pull requests automatically deploy preview URLs
- **Rollback**: Easy rollback in Cloudflare Dashboard

### Deployment Workflow

```bash
# Make changes locally
git add .
git commit -m "feat: update landing page content"

# Push to GitHub
git push origin ajyal-customization

# Cloudflare automatically:
# 1. Detects push
# 2. Runs yarn build
# 3. Deploys to production
# 4. Sends email notification
```

---

## Monitoring & Analytics

### Cloudflare Web Analytics (Free)

1. Go to **Analytics** tab in Pages dashboard
2. View:
   - Page views
   - Unique visitors
   - Top pages
   - Referrers
   - Countries

### Error Tracking

Check **Functions** logs for:
- Build errors
- Runtime errors
- API failures

---

## Troubleshooting

### Build Fails

**Error**: `Command failed with exit code 1`

**Solution**:
```bash
# Test build locally first
yarn install
yarn build

# Check for TypeScript errors
yarn lint
```

### Environment Variables Not Working

**Error**: `VITE_AI_API_KEY is undefined`

**Solution**:
- Verify variable names start with `VITE_`
- Redeploy after adding variables
- Check **Settings > Environment Variables** in dashboard

### Assets Not Loading

**Error**: `Failed to load module`

**Solution**:
- Verify `base` path in `vite.config.ts`
- Check `_redirects` file
- Clear Cloudflare cache

### Custom Domain SSL Issues

**Error**: `Certificate pending`

**Solution**:
- Wait 5-15 minutes for certificate
- Verify DNS records point to Cloudflare
- Check **SSL/TLS** settings (should be "Full")

---

## Performance Optimization

### Already Configured ✅

- [x] Code splitting (vendor, features, icons)
- [x] Asset caching (1 year for static files)
- [x] Minification & compression
- [x] Tree shaking
- [x] Lazy loading routes

### Cloudflare Performance Features

Enable in dashboard:
- **Auto Minify**: HTML, CSS, JS
- **Rocket Loader**: Async JS loading
- **Mirage**: Image optimization
- **Brotli compression**: Better than gzip

---

## Cost Estimate

### Cloudflare Pages (Free Tier)

- ✅ **500 builds/month** (plenty for small teams)
- ✅ **Unlimited requests**
- ✅ **Unlimited bandwidth**
- ✅ **Free SSL certificate**
- ✅ **Global CDN**

### API Costs (Variable)

- **OpenAI GPT-4**: ~$0.03 per 1K tokens
- **Claude 3**: ~$0.015 per 1K tokens
- **Estimate**: $10-50/month for 100 active users

---

## Support & Resources

### Documentation
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React + Vite Best Practices](https://vitejs.dev/guide/build.html)

### Getting Help
- **Cloudflare Community**: [community.cloudflare.com](https://community.cloudflare.com)
- **GitHub Issues**: [github.com/Fadil369/edustation/issues](https://github.com/Fadil369/edustation/issues)
- **Email Support**: support@brainsait.com

---

## Next Steps

1. **Deploy to Cloudflare** (15 minutes)
2. **Configure custom domain** (30 minutes)
3. **Add AI API keys** (5 minutes)
4. **Test all features** (30 minutes)
5. **Share with Ajyal team** ✨

**Ready to deploy?** Click [here](https://dash.cloudflare.com/pages) to get started! 🚀

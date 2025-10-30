# EduStation Deployment Guide

This guide covers deploying EduStation to production with all Phase 3, 4, and 5 features enabled.

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (for multi-tenancy)
- S3-compatible storage (for content library)
- AI API key (OpenAI, Anthropic, or custom)
- SSL certificate for HTTPS

## Environment Setup

1. Copy the environment template:
```bash
cp .env.example .env
```

2. Configure all required environment variables in `.env`:
   - API endpoints
   - AI provider credentials
   - External integration OAuth credentials
   - Storage configuration
   - Database connection string
   - Payment provider keys

## Build for Production

1. Install dependencies:
```bash
npm install
```

2. Build the application:
```bash
npm run build
```

This creates optimized production files in the `dist/` directory.

## Performance Optimization

### Code Splitting

The application is structured for automatic code splitting:
- Each major feature (AI, Marketplace, etc.) is in separate components
- Dynamic imports are used where beneficial
- Lazy loading is implemented for heavy components

### CDN Configuration

Configure your CDN to serve static assets:
1. Set `VITE_CDN_URL` in environment variables
2. Upload `dist/assets/*` to your CDN
3. Configure cache headers for optimal performance

### Caching Strategy

Recommended cache headers:
- HTML files: `Cache-Control: no-cache`
- JS/CSS files: `Cache-Control: public, max-age=31536000, immutable`
- Images: `Cache-Control: public, max-age=86400`

## Multi-Tenancy Setup

### Database Schema

Create the required database tables:
```sql
CREATE TABLE organizations (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  domain VARCHAR(255) UNIQUE NOT NULL,
  subscription_tier VARCHAR(50) NOT NULL,
  settings JSONB,
  branding JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id),
  email VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Tenant Isolation

Each organization has:
- Separate data partition
- Custom branding configuration
- Independent subscription tier
- Isolated user management

## AI Integration

### Supported Providers

1. **OpenAI** (GPT-4, GPT-3.5)
   - Set `VITE_AI_PROVIDER=openai`
   - Configure `VITE_AI_API_KEY`

2. **Anthropic** (Claude)
   - Set `VITE_AI_PROVIDER=anthropic`
   - Configure `VITE_AI_API_KEY`

3. **Custom API**
   - Set `VITE_AI_PROVIDER=custom`
   - Configure `VITE_AI_API_URL`

### Rate Limiting

Implement rate limiting for AI endpoints:
- Free tier: 100 requests/day
- Pro tier: 1,000 requests/month
- Enterprise: Unlimited

## External Integrations

### OAuth Configuration

For each integration, configure OAuth credentials:

1. **Google Classroom**
   - Create OAuth 2.0 credentials in Google Cloud Console
   - Add authorized redirect URI: `https://your-domain.com/auth/google/callback`
   - Set `VITE_GOOGLE_CLIENT_ID`

2. **Zoom**
   - Create Zoom OAuth app
   - Configure redirect URI
   - Set `VITE_ZOOM_CLIENT_ID`

3. **Slack**
   - Create Slack app
   - Enable OAuth scopes
   - Set `VITE_SLACK_CLIENT_ID`

4. **GitHub**
   - Create GitHub OAuth app
   - Set `VITE_GITHUB_CLIENT_ID`

## Content Library Storage

### S3 Configuration

1. Create S3 bucket: `edustation-content`
2. Configure CORS:
```json
{
  "AllowedOrigins": ["https://your-domain.com"],
  "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
  "AllowedHeaders": ["*"]
}
```

3. Set environment variables:
   - `VITE_S3_BUCKET`
   - `VITE_S3_REGION`
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`

## Payment Integration

### Stripe Setup

1. Create Stripe account
2. Configure products and pricing:
   - Free: $0/month
   - Pro: $49/month or $470/year
   - Enterprise: $199/month or $1990/year

3. Set up webhooks for subscription events
4. Configure environment variables:
   - `VITE_STRIPE_PUBLIC_KEY`
   - `STRIPE_SECRET_KEY`

## Deployment Platforms

### Vercel

```bash
npm install -g vercel
vercel --prod
```

Configure environment variables in Vercel dashboard.

### Netlify

1. Connect repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Configure environment variables

### AWS

1. Build application: `npm run build`
2. Upload `dist/` to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain with Route 53

### Docker

```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t edustation .
docker run -p 80:80 edustation
```

## Monitoring

### Application Monitoring

1. Configure Sentry for error tracking:
```javascript
Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: process.env.NODE_ENV
})
```

2. Set up analytics:
   - Google Analytics
   - Mixpanel
   - Custom analytics

### Performance Monitoring

Monitor key metrics:
- Page load time
- API response time
- Error rate
- User engagement
- Subscription conversion

## Security

### Best Practices

1. Enable HTTPS only
2. Implement Content Security Policy
3. Use secure authentication
4. Sanitize user inputs
5. Implement rate limiting
6. Regular security audits

### Data Privacy

Comply with regulations:
- GDPR (Europe)
- CCPA (California)
- FERPA (Education)
- COPPA (Children's data)

## Scaling

### Horizontal Scaling

- Deploy multiple application instances
- Use load balancer (AWS ALB, Nginx)
- Implement session management
- Cache frequently accessed data

### Database Scaling

- Read replicas for queries
- Write master for updates
- Connection pooling
- Query optimization

## Maintenance

### Updates

Regular maintenance tasks:
1. Update dependencies monthly
2. Security patches within 24 hours
3. Feature releases quarterly
4. Database backups daily

### Backup Strategy

1. Database: Daily automated backups
2. File storage: Versioned with S3
3. Configuration: Version controlled
4. Recovery time objective: < 4 hours

## Support

For deployment assistance:
- Documentation: https://docs.edustation.example.com
- Support: support@edustation.example.com
- Community: https://community.edustation.example.com

## Troubleshooting

### Common Issues

1. **Build fails**
   - Clear `node_modules` and reinstall
   - Check Node.js version
   - Verify all environment variables

2. **AI features not working**
   - Verify API key is valid
   - Check rate limits
   - Review error logs

3. **Integrations failing**
   - Verify OAuth credentials
   - Check redirect URIs
   - Test with OAuth playground

4. **Performance issues**
   - Enable CDN
   - Implement caching
   - Optimize database queries
   - Review bundle size

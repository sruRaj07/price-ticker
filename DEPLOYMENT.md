# Deployment Guide

## Vercel Deployment

### Step 1: Prepare Repository

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Token Trading Table"
```

2. Create a GitHub repository and push:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

### Step 3: Verify Deployment

1. Check the deployment URL provided by Vercel
2. Test all features:
   - Table loading
   - Sorting functionality
   - Popover interactions
   - Modal dialogs
   - Responsive design (test on mobile)
   - Real-time price updates

## Environment Variables

No environment variables are required for this project as all data is mocked.

## Build Settings

Vercel will automatically detect:
- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

## Performance Optimization

After deployment, verify:
1. Lighthouse score (should be ≥ 90)
2. Mobile responsiveness (test at 320px width)
3. Loading performance
4. Interaction responsiveness (< 100ms)

## Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Monitoring

Vercel provides:
- Real-time logs
- Performance metrics
- Analytics (if enabled)
- Error tracking

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check for TypeScript errors: `npm run build`

### Runtime Errors
- Check Vercel logs
- Verify all environment variables are set
- Test locally with `npm run build && npm start`

### Performance Issues
- Enable Vercel Analytics
- Check bundle size
- Optimize images (if any)
- Review Lighthouse report


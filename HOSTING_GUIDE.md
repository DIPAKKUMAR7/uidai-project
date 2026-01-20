# Hosting Guide for UIDAI Intelligence System

## Option 1: Vercel (Recommended - Easiest)

### Prerequisites
- GitHub account (free)
- Vercel account (free)

### Step 1: Push to GitHub
```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit - UIDAI Intelligence System with data integration"

# Create a new repo on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/uidai-intelligence.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" and connect with GitHub
3. Click "Import Project"
4. Select your repository
5. Vercel will auto-detect it's a Vite project
6. Click "Deploy"

**Your app will be live at:** `https://uidai-intelligence.vercel.app/`

### Environment Variables (if needed)
- No additional env vars needed for current setup
- If you add backend, add `VITE_API_URL` in Vercel project settings

### Automatic Deployments
- Every push to `main` branch auto-deploys to production
- Preview deployments for pull requests

---

## Option 2: Netlify (Alternative - Also Easy)

### Step 1: Build locally
```bash
npm run build
```

### Step 2: Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

**Your app will be live at:** `https://your-site-name.netlify.app/`

---

## Option 3: AWS S3 + CloudFront (Production Ready)

### Prerequisites
- AWS Account
- AWS CLI installed

### Step 1: Build
```bash
npm run build
```

### Step 2: Create S3 Bucket
```bash
aws s3 mb s3://uidai-intelligence-YOUR-NAME --region us-east-1
```

### Step 3: Upload Files
```bash
aws s3 sync dist/ s3://uidai-intelligence-YOUR-NAME/ --delete
```

### Step 4: Configure for Web Hosting
```bash
aws s3 website s3://uidai-intelligence-YOUR-NAME/ \
  --index-document index.html \
  --error-document index.html
```

### Step 5: CloudFront Distribution
1. Go to AWS CloudFront console
2. Create new distribution
3. Set origin to your S3 bucket
4. Set default root object to `index.html`
5. Custom error responses: 404 → `/index.html` (for SPA routing)

---

## Option 4: GitHub Pages (Free but Limited)

### Step 1: Update vite.config.ts
```typescript
export default defineConfig({
  base: '/uidai-intelligence/',  // Replace with your repo name
  plugins: [react()],
})
```

### Step 2: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 3: Update package.json
```json
{
  "scripts": {
    "build": "vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

### Step 4: Deploy
```bash
npm run deploy
```

**Your app will be live at:** `https://your-github-username.github.io/uidai-intelligence/`

---

## Recommended: Vercel Setup Steps

### Quick Start (5 minutes)

1. **Install GitHub Desktop** (optional but easier)
   - Download from github.com/desktop

2. **Create GitHub Repository**
   ```bash
   git add .
   git commit -m "UIDAI Intelligence System - Production Ready"
   git push
   ```

3. **Go to Vercel**
   - Sign up at [vercel.com](https://vercel.com)
   - Click "New Project"
   - Connect GitHub account
   - Select this repository
   - Click Deploy

4. **Done!**
   - Vercel gives you a URL instantly
   - Updates automatically when you push to GitHub

### Configuration (vercel.json)
Create `vercel.json` in project root for better control:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_URL": "@api_url"
  }
}
```

---

## Data in Production

### Current Setup
- Data files are bundled with the build
- No server needed for current setup
- Works offline after initial load

### If Adding Backend Server
Move to this structure:
```
Project
├── frontend/   (React app)
└── backend/    (Node.js/Express server)
```

Deploy:
- Frontend: Vercel
- Backend: Heroku, Railway, or Render

---

## Domain Setup (Optional)

### For Vercel
1. Go to Vercel dashboard → Project settings
2. Go to "Domains"
3. Add your custom domain (buy from GoDaddy, Namecheap, etc.)
4. Follow DNS setup instructions

### Connect Custom Domain
Add DNS records from domain registrar:
- CNAME: your-domain.com → cname.vercel-dns.com

---

## Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] `npm run build` works locally
- [ ] No console errors in browser
- [ ] All data visualizations load correctly
- [ ] Responsive design tested (mobile/tablet/desktop)
- [ ] Environment variables set (if any)
- [ ] Hosting platform account created
- [ ] Project deployed and URL working
- [ ] Custom domain configured (optional)
- [ ] HTTPS enabled (automatic on Vercel/Netlify)

---

## Troubleshooting

### Build Fails
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Data Not Loading
- Check that all files are in `src/data/` folder
- Verify file names match exactly (case-sensitive)
- Check browser console for errors

### Routing Issues
- Single Page Apps need catch-all routing
- Vercel/Netlify handle this automatically
- AWS S3: Configure 404 → index.html error document

### Performance Slow
- Check build output size: `npm run build` shows size stats
- Optimize images if any
- Consider code splitting for large components

---

## Monitoring & Updates

### After Deployment
1. Share the URL with team
2. Monitor browser console for errors
3. Check analytics (Vercel provides basic analytics)
4. Update data files as needed (push to GitHub, auto-deploys)

### Future Enhancements
- Add backend API for real-time data
- User authentication (Firebase, Auth0)
- Database for historical data
- Email alerts for critical events

---

## Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/
- **AWS Docs**: https://docs.aws.amazon.com/
- **Vite Docs**: https://vitejs.dev/guide/deployment.html

---

**Choose Vercel for the easiest deployment experience!**
Start with the "Quick Start (5 minutes)" section above.

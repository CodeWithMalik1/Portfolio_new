# Deploy Portfolio to Vercel - Step by Step Guide

Your portfolio is ready to deploy! Follow these steps:

## Option 1: Deploy via Vercel Dashboard (Recommended for Beginners)

### Step 1: Push to GitHub

1. **Create a GitHub repository:**
   - Go to [https://github.com/new](https://github.com/new)
   - Name it: `portfolio` or `malik-portfolio`
   - Make it **Public** (required for free Vercel hosting)
   - Click **"Create repository"**

2. **Push your code to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
   
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repo name.

### Step 2: Deploy to Vercel

1. **Go to Vercel:**
   - Visit [https://vercel.com](https://vercel.com)
   - Sign up/Login with your **GitHub account** (easiest)

2. **Import your project:**
   - Click **"Add New"** → **"Project"**
   - Select your GitHub repository
   - Click **"Import"**

3. **Configure project (Auto-detected):**
   - Framework Preset: **Vite** (should auto-detect)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
   - Install Command: `npm install` (default)

4. **Deploy:**
   - Click **"Deploy"**
   - Wait 1-2 minutes for build to complete
   - Your site will be live! 🎉

### Step 3: Get Your Live URL

After deployment, Vercel will give you:
- **Live URL**: `https://your-project-name.vercel.app`
- You can also add a custom domain later

---

## Option 2: Deploy via Vercel CLI (Fast & Easy)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

From your project directory:

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → Press Enter (uses folder name)
- **Directory?** → `./`
- **Override settings?** → No

### Step 4: Production Deploy

```bash
vercel --prod
```

Your site is now live! 🚀

---

## After Deployment Checklist

✅ **Test your live site:**
- [ ] Check all pages load correctly
- [ ] Test contact form (should work with Formspree)
- [ ] Test resume download
- [ ] Check mobile responsiveness
- [ ] Verify all links work

✅ **Update Formspree settings (if needed):**
- Go to Formspree dashboard
- Add your Vercel domain to allowed domains
- This prevents CORS issues

✅ **Custom Domain (Optional):**
- In Vercel dashboard → Settings → Domains
- Add your custom domain
- Follow DNS setup instructions

---

## Important Notes

1. **Resume PDF**: Make sure `public/resume.pdf` is a valid PDF file (not empty)

2. **Formspree**: Your form endpoint is already configured: `https://formspree.io/f/mdkppjab`

3. **Environment Variables**: Not needed for this project

4. **Auto-Deployments**: Every push to `main` branch will auto-deploy

5. **Build Settings**: Already configured in `vercel.json`

---

## Troubleshooting

**Build fails?**
- Check Vercel build logs
- Make sure all dependencies are in `package.json`
- Try `npm run build` locally first

**Form not working?**
- Check Formspree dashboard
- Verify form endpoint is correct
- Check browser console for errors

**404 errors on refresh?**
- `vercel.json` is already configured to handle this
- Vercel should auto-detect Vite settings

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Vercel (CLI)
vercel

# Deploy to production (CLI)
vercel --prod
```

---

## Your Portfolio Features on Vercel

✅ Fast global CDN  
✅ HTTPS enabled  
✅ Auto-deployments  
✅ Free SSL certificate  
✅ Custom domain support  
✅ Analytics available  

**That's it! Your portfolio will be live in minutes!** 🎉

Need help? Check:
- [Vercel Docs](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#vercel)


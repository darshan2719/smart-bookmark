# Deployment Guide - Smart Bookmark App

## Quick Deploy to Vercel ▲

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/smart-bookmark-app.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

6. Click **Deploy**

### Step 3: Update Supabase Redirect URLs

After deployment, update Supabase settings:

1. Go to Supabase Dashboard
2. Settings → Authentication → URL Configuration
3. Add your Vercel URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: `https://your-app.vercel.app/auth/callback`

### Step 4: Test Your Deployment

1. Visit your Vercel URL
2. Click "Sign in with Google"
3. Add a bookmark
4. Open app in another tab
5. Verify real-time sync works!

---

## Alternative: Deploy to Netlify

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy on Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Framework: Next.js

6. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

7. Click "Deploy site"

### Step 3: Configure Next.js for Netlify

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 4: Update Supabase Redirect URLs

Same as Vercel, but use your Netlify URL.

---

## Custom Domain Setup

### For Vercel:

1. Go to project settings
2. Domains → Add Domain
3. Enter your domain
4. Follow DNS configuration instructions

### For Netlify:

1. Go to site settings
2. Domain management → Add custom domain
3. Follow DNS setup

### Update Supabase:

Add your custom domain to redirect URLs:
```
https://yourdomain.com
https://yourdomain.com/auth/callback
```

---

## Environment Variables Checklist

Make sure these are set in your deployment platform:

- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`

**Never commit `.env.local` to Git!**

---

## Troubleshooting

### Issue: "Invalid login credentials"
- Verify environment variables are set
- Check Supabase URL and Key are correct
- Ensure Google OAuth is enabled in Supabase

### Issue: "Redirect URI mismatch"
- Add your deployment URL to Supabase redirect URLs
- Make sure it matches exactly (no trailing slash)

### Issue: "Bookmarks not saving"
- Check browser console for errors
- Verify RLS policies are set up correctly
- Check Supabase logs

### Issue: "Real-time not working"
- Verify Realtime is enabled on table
- Check browser console for subscription errors
- Try refreshing the page

---

## Post-Deployment Checklist

- [ ] App loads without errors
- [ ] Google login works
- [ ] Can add bookmarks
- [ ] Can delete bookmarks
- [ ] Real-time sync works (test with 2 tabs)
- [ ] Only see your own bookmarks
- [ ] Custom domain configured (optional)

---

## Monitoring & Analytics

### Add Vercel Analytics

1. Go to project settings in Vercel
2. Analytics tab
3. Enable Analytics
4. Deploy to activate

### Add Google Analytics

1. Get GA4 tracking ID
2. Add to `app/layout.js`:

```javascript
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

---

## Performance Optimization

### Enable Edge Functions

Update `next.config.js`:

```javascript
module.exports = {
  experimental: {
    runtime: 'edge',
  },
}
```

### Enable Caching

Vercel automatically caches your build.

### Image Optimization

Already enabled by Next.js!

---

## Updating Your App

When you push changes to GitHub:

**Vercel**: Auto-deploys from main branch
**Netlify**: Auto-deploys from main branch

Manual deploy:
```bash
git add .
git commit -m "Update feature"
git push origin main
```

---

## Backup & Recovery

### Database Backup

Supabase automatically backs up your database.

Manual backup:
1. Supabase → Database → Backups
2. Create backup
3. Download if needed

### Code Backup

Your code is on GitHub - always safe!

---

## Cost Estimate

### Free Tier:
- **Vercel**: Free (100GB bandwidth)
- **Supabase**: Free (500MB database, 2GB bandwidth)
- **Total**: $0/month for small apps

### Paid Tier:
- **Vercel Pro**: $20/month
- **Supabase Pro**: $25/month
- **Custom Domain**: ~$12/year

---

## Security Checklist

- [x] RLS policies enabled
- [x] Environment variables not in code
- [x] HTTPS enabled (automatic)
- [x] OAuth only (no passwords)
- [x] User data isolated
- [x] API keys secure

---

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Test all features
3. ✅ Share with users
4. ✅ Monitor usage
5. ✅ Add features
6. ✅ Scale as needed

---

**Your app is now live! 🎉**

Share your deployment URL:
- On LinkedIn
- On Twitter
- In your portfolio
- With friends!

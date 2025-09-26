# 🚀 Harmonix Deployment Guide

This guide will walk you through deploying Harmonix to Vercel with a production-ready database setup.

## 📋 Prerequisites

- **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
- **Git Repository**: Your Harmonix project should be in a Git repository
- **Database**: Choose one of the following for production:
  - **PlanetScale** (MySQL) - Recommended for serverless
  - **Supabase** (PostgreSQL)
  - **Railway** (PostgreSQL)
  - **Neon** (PostgreSQL)

## 🗄️ Step 1: Set Up Production Database

### Option A: PlanetScale (Recommended)

1. **Create PlanetScale Account**
   - Visit [planetscale.com](https://planetscale.com)
   - Create a free account

2. **Create Database**
   ```bash
   # Install PlanetScale CLI
   npm install -g @planetscale/cli

   # Login to PlanetScale
   pscale auth login

   # Create database
   pscale database create harmonix-prod

   # Get connection string
   pscale database show harmonix-prod
   ```

3. **Get Database URL**
   - Copy the `DATABASE_URL` from PlanetScale dashboard
   - Format: `mysql://username:password@host/database?sslaccept=strict`

### Option B: Supabase

1. **Create Supabase Project**
   - Visit [supabase.com](https://supabase.com)
   - Create a new project

2. **Get Connection String**
   - Go to Settings → Database
   - Copy the "Connection string" (URI)
   - Replace `[YOUR-PASSWORD]` with your database password

## 🔧 Step 2: Configure Environment Variables

### Create Environment Variables in Vercel

1. **Go to Vercel Dashboard**
   - Visit [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "New Project" or import your repository

2. **Add Environment Variables**

   Go to Project Settings → Environment Variables and add:

   ```env
   DATABASE_URL=your_database_connection_string_here
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
   ```

   **Database Notes:**
   - The schema uses **PostgreSQL syntax** for compatibility
   - For **SQLite** (development): Use `file:./dev.db`
   - For **PostgreSQL** (production): Use your database connection string
   - For **MySQL** (PlanetScale): Update the schema provider to "mysql" if needed

   **Security Notes:**
   - Use a strong, random JWT secret (at least 32 characters)
   - Never commit these values to your repository
   - Use different values for production and preview deployments

## 🏗️ Step 3: Deploy to Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # From your project root
   vercel

   # Follow the prompts:
   # - Link to existing project or create new
   # - Select project name
   # - Configure settings (use defaults)
   ```

4. **Set Production Environment Variables**
   ```bash
   vercel env add DATABASE_URL
   vercel env add JWT_SECRET
   vercel env add NEXT_PUBLIC_APP_URL
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub Integration

1. **Connect Repository**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will automatically detect it's a Next.js project

2. **Configure Build Settings**
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (leave default)
   - **Build Command**: `npm run build` (automatic)
   - **Output Directory**: `.next` (automatic)

3. **Add Environment Variables**
   - In Vercel dashboard, go to your project
   - Settings → Environment Variables
   - Add the variables from Step 2

4. **Deploy**
   - Push to your main branch or create a deployment manually
   - Vercel will build and deploy automatically

## 🗃️ Step 4: Database Migration

### For PlanetScale

```bash
# Install Prisma CLI globally (if not already)
npm install -g prisma

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push --accept-data-loss

# Optional: Create migration file
npx prisma migrate dev --name init
```

### For Other Databases

```bash
# Push schema to database
npx prisma db push

# Or create and run migrations
npx prisma migrate deploy
```

## 🔍 Step 5: Verify Deployment

### Check Application
1. **Visit your Vercel URL**
   - Should show Harmonix login page
   - No console errors

2. **Test Authentication**
   - Try registering a new account
   - Login/logout functionality
   - Protected routes work

3. **Test Database**
   - Create a project
   - Add tracks
   - Data persists across sessions

### Check Logs
```bash
# View deployment logs
vercel logs

# View function logs
vercel logs --follow
```

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Errors
```bash
# Check database URL format
echo $DATABASE_URL

# Test connection
npx prisma db push --preview-feature
```

#### Build Failures
```bash
# Check build logs
vercel logs --build

# Local build test
npm run build
```

#### Environment Variables
```bash
# Check variables are set
vercel env ls

# Redeploy after env changes
vercel --prod
```

#### Prisma Issues
```bash
# Regenerate client
npx prisma generate

# Reset database (CAUTION: destroys data)
npx prisma migrate reset --force
```

## 🔄 Step 6: Post-Deployment Tasks

### Set Up Custom Domain (Optional)
1. **In Vercel Dashboard**
   - Project Settings → Domains
   - Add your custom domain
   - Configure DNS records

2. **Update Environment Variables**
   ```env
   NEXT_PUBLIC_APP_URL=https://yourdomain.com
   ```

### Enable Analytics (Optional)
1. **Vercel Analytics**
   - Project Settings → Analytics
   - Enable Vercel Analytics

2. **Custom Analytics**
   - Add your preferred analytics service
   - Update environment variables

### Configure Monitoring (Optional)
1. **Error Monitoring**
   - Add Sentry or similar service
   - Configure error reporting

2. **Performance Monitoring**
   - Set up performance tracking
   - Monitor API response times

## 📊 Step 7: Monitor and Maintain

### Regular Tasks
- **Monitor Logs**: Check Vercel dashboard regularly
- **Database Backups**: Ensure your database provider has backups
- **Security Updates**: Keep dependencies updated
- **Performance**: Monitor response times and optimize

### Scaling Considerations
- **Database**: Monitor connection limits and performance
- **Functions**: Check function execution times
- **Storage**: Plan for file uploads if implementing
- **Caching**: Implement appropriate caching strategies

## 🚀 Advanced Configuration

### Custom Build Settings
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "functions": {
    "src/app/api/**/*.ts": {
      "maxDuration": 30
    }
  }
}
```

### Preview Deployments
- Every push to feature branches creates a preview deployment
- Use different environment variables for previews
- Test features before merging to main

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📞 Support

If you encounter issues:

1. **Check Vercel Status**: [vercel.com/status](https://vercel.com/status)
2. **Review Documentation**: [vercel.com/docs](https://vercel.com/docs)
3. **Community Support**: [vercel.com/community](https://vercel.com/community)
4. **GitHub Issues**: Report bugs in the Harmonix repository

## 🎉 Success!

Once deployed, your Harmonix music collaboration platform will be live and accessible worldwide through Vercel's global CDN. Users can now:

- ✅ Create accounts and profiles
- ✅ Collaborate on music projects
- ✅ Use AI-powered music tools
- ✅ Join challenges and contests
- ✅ Learn music production
- ✅ Access analytics and insights

**Your Harmonix platform is now production-ready!** 🎵🚀

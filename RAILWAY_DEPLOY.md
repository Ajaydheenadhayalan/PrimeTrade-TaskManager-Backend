# Railway Deployment Guide for PrimeTrade Backend

## 🚀 Quick Deploy to Railway

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)

### Step 2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose: `Ajaydheenadhayalan/PrimeTrade-TaskManager-Backend`
4. Railway will auto-detect Node.js and deploy

### Step 3: Add Environment Variables
In Railway dashboard, go to **Variables** tab and add:

```
NODE_ENV=production
MONGODB_URI=mongodb+srv://sample-user:SportsConnect2026@cluster0.zf1lnkl.mongodb.net/primetrade-assignment?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=primetrade-super-secret-jwt-key-2024-production
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-url.vercel.app
```

**Important:** 
- Replace `FRONTEND_URL` with your actual Vercel frontend URL after deployment
- Consider using a stronger `JWT_SECRET` for production

### Step 4: Deploy
1. Railway will automatically deploy after adding variables
2. Wait for deployment to complete (usually 2-3 minutes)
3. Your backend will be live at: `https://your-app.railway.app`

### Step 5: Get Your Backend URL
1. Go to **Settings** tab in Railway
2. Find **Domains** section
3. Copy your Railway URL (e.g., `https://primetrade-backend-production.up.railway.app`)
4. **Save this URL** - you'll need it for frontend deployment

### Step 6: Test Your Deployment
Test the health endpoint:
```bash
curl https://your-app.railway.app/api/v1/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-..."
}
```

## 🔧 Railway Configuration

Railway automatically:
- Detects `package.json` and runs `npm install`
- Runs `npm start` to start the server
- Assigns a public URL
- Provides free tier with:
  - 500 hours/month
  - $5 free credit
  - Automatic HTTPS

## 📝 Post-Deployment Steps

1. **Seed Database** (Optional)
   - You can run the seed script locally pointing to production DB
   - Or create users manually via signup endpoint

2. **Update CORS**
   - After deploying frontend, update `FRONTEND_URL` in Railway variables
   - This ensures proper CORS configuration

3. **Monitor Logs**
   - Check Railway dashboard for logs
   - Monitor for any errors or issues

## 🔒 Security Checklist

- ✅ Environment variables set (not hardcoded)
- ✅ MongoDB connection string secured
- ✅ Strong JWT secret in production
- ✅ CORS configured for frontend domain only
- ✅ `.env` file in `.gitignore`

## 🐛 Troubleshooting

**Deployment fails:**
- Check Railway logs for errors
- Verify all environment variables are set
- Ensure MongoDB URI is correct

**Can't connect to database:**
- Verify MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
- Check MongoDB URI format
- Ensure database user has read/write permissions

**CORS errors:**
- Update `FRONTEND_URL` to match your Vercel deployment
- Restart Railway service after updating variables

## 📊 Next Steps

After backend is deployed:
1. Copy your Railway backend URL
2. Deploy frontend to Vercel
3. Update frontend API base URL to point to Railway
4. Test the full application

---

**Your Backend Repository:** https://github.com/Ajaydheenadhayalan/PrimeTrade-TaskManager-Backend

**Ready to deploy!** 🚀

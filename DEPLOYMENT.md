# Healthcare Translation App - Deployment Guide

## Quick Deployment to Vercel

### Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Healthcare translation app"
   ```

2. **Push to GitHub**:
   ```bash
   # Create a new repository on GitHub first, then:
   git remote add origin https://github.com/YOUR_USERNAME/healthcare-translation-app.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Set Up MongoDB Atlas (Free Tier)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Replace `<password>` with your actual password
7. Add `/healthcare-translation` at the end

### Step 3: Get OpenAI API Key (Optional)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Go to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-`)

**Note**: The app works without OpenAI key, but AI summaries will show a fallback message.

### Step 4: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Easiest)

1. Go to [Vercel](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `OPENAI_API_KEY`: Your OpenAI API key (optional)
   - `PORT`: 3001
7. Click "Deploy"

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts and add environment variables when asked
```

### Step 5: Configure Environment Variables in Vercel

1. Go to your project in Vercel dashboard
2. Navigate to "Settings" → "Environment Variables"
3. Add:
   - `MONGODB_URI`: `mongodb+srv://username:password@cluster.mongodb.net/healthcare-translation`
   - `OPENAI_API_KEY`: `sk-your-key-here` (optional)
   - `PORT`: `3001`
4. Redeploy if needed

### Step 6: Test Your Deployment

1. Visit your Vercel URL (e.g., `https://your-app.vercel.app`)
2. Test all features:
   - Select roles and languages
   - Send messages
   - Record audio
   - Search conversations
   - Generate summary

---

## Alternative: Deploy to Railway

1. Go to [Railway](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables in Railway dashboard
6. Railway will auto-deploy

---

## Alternative: Deploy to Render

1. Go to [Render](https://render.com)
2. Sign up
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run server`
6. Add environment variables
7. Deploy

---

## Local Development

To run locally:

```bash
# Install dependencies
npm install

# Create .env file with your credentials
# MONGODB_URI=mongodb://localhost:27017/healthcare-translation
# OPENAI_API_KEY=your-key-here

# Run both frontend and backend
npm run dev

# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

---

## Troubleshooting

### MongoDB Connection Issues
- Ensure your IP is whitelisted in MongoDB Atlas (use 0.0.0.0/0 for all IPs)
- Check connection string format
- Verify username and password are correct

### Audio Recording Not Working
- Ensure HTTPS is enabled (required for MediaRecorder API)
- Check browser permissions for microphone access
- Test in Chrome/Edge for best compatibility

### Translation Not Working
- LibreTranslate is free but may have rate limits
- Check network connectivity
- Verify API is accessible

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (18+ required)
- Verify all dependencies are installed

---

## Post-Deployment Checklist

- [ ] Test message sending in both roles
- [ ] Test audio recording and playback
- [ ] Test search functionality
- [ ] Test AI summary generation
- [ ] Test on mobile devices
- [ ] Verify MongoDB connection
- [ ] Check console for errors

---

## Updating Your Deployment

```bash
# Make changes to your code
git add .
git commit -m "Your commit message"
git push origin main

# Vercel will auto-deploy on push
```

---

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify environment variables are set correctly
3. Check MongoDB Atlas network access settings
4. Ensure all dependencies are installed

Good luck with your deployment! 🚀

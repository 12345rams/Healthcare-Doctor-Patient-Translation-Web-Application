# Git Setup Script

## Initialize Git Repository

Run these commands to set up your Git repository:

```bash
# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Healthcare translation app with all features"

# Create GitHub repository (do this on GitHub website first)
# Then link it:
git remote add origin https://github.com/YOUR_USERNAME/healthcare-translation-app.git
git branch -M main
git push -u origin main
```

## What to Include in GitHub

✅ **Include:**
- All source code (`src/`, `server/`)
- Configuration files (`package.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`)
- Documentation (`README.md`, `DEPLOYMENT.md`, `QUICKSTART.md`)
- `.gitignore` file
- `.env.example` (template)

❌ **Exclude (already in .gitignore):**
- `node_modules/`
- `.env` (contains secrets)
- `dist/` (build output)
- `public/uploads/` (audio files)

## Quick Commands

```bash
# Check status
git status

# Add new changes
git add .
git commit -m "Your message"
git push

# Create new branch for features
git checkout -b feature/your-feature-name
```

## Repository Checklist

- [ ] Create repository on GitHub
- [ ] Make it public (required for assignment)
- [ ] Add description: "Healthcare doctor-patient translation web app with AI summaries"
- [ ] Add topics: `react`, `typescript`, `healthcare`, `translation`, `ai`
- [ ] Push code
- [ ] Verify README displays properly
- [ ] Add deployed URL to README once deployed

## Next Steps

1. **Push to GitHub** (use commands above)
2. **Deploy to Vercel** (see DEPLOYMENT.md)
3. **Update README** with deployed URL
4. **Submit** GitHub and deployed links

Good luck! 🚀

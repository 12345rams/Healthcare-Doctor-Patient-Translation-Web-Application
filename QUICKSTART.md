# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Create a `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/healthcare-translation
OPENAI_API_KEY=your-openai-key-here
PORT=3001
```

**Quick Setup Options:**
- **MongoDB**: Use local MongoDB OR [MongoDB Atlas free tier](https://www.mongodb.com/cloud/atlas)
- **OpenAI**: Optional - app works without it, but AI summaries won't be available

### 3. Run the App
```bash
npm run dev
```

Visit:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

### 4. Start Using

1. **Select your role**: Doctor or Patient
2. **Choose languages**: Pick different languages for doctor and patient
3. **Start chatting**: Type messages or record audio
4. **Try features**:
   - Send text messages (auto-translated)
   - Record audio messages
   - Search conversations
   - Generate AI summary

---

## 📦 What's Included

✅ Real-time translation (11 languages)  
✅ Text chat with role distinction  
✅ Audio recording & playback  
✅ Conversation logging & persistence  
✅ Search functionality  
✅ AI-powered medical summaries  
✅ Mobile responsive design  

---

## 🌐 Deploy to Production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Deploy to Vercel:**
```bash
npm i -g vercel
vercel
```

---

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Express + Node.js
- **Database**: MongoDB
- **Translation**: LibreTranslate (free)
- **AI**: OpenAI GPT-3.5

---

## 📖 Full Documentation

See [README.md](./README.md) for complete documentation.

---

## ⚡ Tips

- **No MongoDB?** The app will show connection errors but you can still see the UI
- **No OpenAI key?** AI summaries will show a fallback message
- **Translation not working?** Check internet connection (uses free LibreTranslate API)

---

## 🐛 Common Issues

**Port already in use:**
```bash
# Change PORT in .env file to 3002 or another available port
```

**MongoDB connection failed:**
```bash
# Use MongoDB Atlas cloud database instead of local
# See DEPLOYMENT.md for setup instructions
```

**Audio recording not working:**
- Use Chrome or Edge browser
- Ensure microphone permissions are granted
- HTTPS required in production

---

## 📞 Need Help?

Check the full [README.md](./README.md) for:
- Detailed feature documentation
- Architecture overview
- API documentation
- Troubleshooting guide

---

Built with ❤️ for Nao Medical

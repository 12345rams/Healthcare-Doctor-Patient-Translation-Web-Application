# Healthcare Doctor-Patient Translation Web Application

A full-stack real-time translation application that bridges communication between doctors and patients speaking different languages, featuring audio recording, conversation logging, search functionality, and AI-powered medical summaries.

🔗 **Live Demo**: [Your Deployed URL Here]  
📦 **GitHub Repository**: [Your GitHub URL Here]

---

## 📋 Project Overview

This application was built as a pre-interview take-home assignment for Nao Medical. It demonstrates the ability to architect a complex multi-feature application, integrate AI/LLM APIs, handle audio data, and deploy a working product within time constraints.

### Problem Statement
Healthcare providers often face language barriers when communicating with patients. This application provides a real-time translation bridge that allows doctors and patients to communicate effectively in their preferred languages, with conversation logging and AI-powered summaries for medical documentation.

---

## ✨ Features Implemented

### ✅ Core Functionalities (All Mandatory Features Completed)

1. **Real-Time Doctor-Patient Translation**
   - Support for two distinct roles: Doctor and Patient
   - Messages are automatically translated between selected languages
   - Near real-time translation using LibreTranslate API
   - Support for 11 languages including English, Spanish, French, German, Italian, Portuguese, Russian, Chinese, Japanese, Arabic, and Hindi

2. **Text Chat Interface**
   - Clean, intuitive UI with clear visual distinction between Doctor (blue) and Patient (green) messages
   - Real-time message display with smooth animations
   - Shows both original text and translated text for each message
   - Timestamps for all messages
   - Auto-scroll to latest messages

3. **Audio Recording & Storage**
   - Browser-based audio recording using MediaRecorder API
   - Visual recording indicator with timer
   - Recorded audio clips are stored and playable within conversation thread
   - Audio files stored in local file system (can be upgraded to Cloudinary)
   - Built-in audio player for each message with audio

4. **Conversation Logging**
   - All conversations persist in MongoDB database
   - Messages logged with timestamps, roles, original text, translations, and audio URLs
   - Conversation history persists beyond active session
   - Automatic conversation recovery on page reload using localStorage
   - Ability to start new conversations

5. **Conversation Search**
   - Full-text search across all logged conversations
   - Search through both original and translated text
   - Keyword highlighting in search results
   - Context preview for each match
   - Real-time search results display

6. **AI-Powered Summary**
   - Generate concise summaries at any point during or after conversation
   - Powered by OpenAI GPT-3.5-turbo
   - Extracts medically important information:
     - Symptoms mentioned
     - Diagnoses discussed
     - Medications prescribed
     - Follow-up actions
   - Structured, easy-to-read summary format
   - Graceful fallback if API key not configured

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Vanilla CSS** with custom design system
- **MediaRecorder API** for browser-based audio recording
- **Fetch API** for HTTP requests

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **MongoDB** with **Mongoose** for data persistence
- **Multer** for file uploads
- **CORS** for cross-origin requests

### APIs & Services
- **LibreTranslate** - Free, open-source translation API (no API key required)
- **OpenAI GPT-3.5-turbo** - AI-powered medical summaries
- **MongoDB Atlas** - Cloud database (free tier)

### Development Tools
- **tsx** - TypeScript execution for development
- **concurrently** - Run frontend and backend simultaneously
- **dotenv** - Environment variable management

---

## 📁 Project Structure

```
healthcare-translation-app/
├── server/                    # Backend Express server
│   ├── index.ts              # Main server file with all API routes
│   ├── lib/
│   │   ├── db.ts             # MongoDB connection
│   │   ├── translation.ts    # Translation service
│   │   └── ai.ts             # OpenAI integration
│   └── models/
│       └── Conversation.ts   # Mongoose schema
├── src/                      # Frontend React app
│   ├── components/
│   │   ├── AudioRecorder.tsx # Audio recording component
│   │   ├── MessageBubble.tsx # Message display component
│   │   ├── SearchPanel.tsx   # Search functionality
│   │   └── SummaryPanel.tsx  # AI summary display
│   ├── App.tsx               # Main application component
│   ├── main.tsx              # React entry point
│   ├── index.css             # Global styles
│   └── types.ts              # TypeScript interfaces
├── public/
│   └── uploads/              # Audio file storage
├── package.json
├── vite.config.ts
├── tsconfig.json
└── .env.example
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account (free tier) OR local MongoDB instance
- OpenAI API key (optional, for AI summaries)

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd medicalAssignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare-translation
   OPENAI_API_KEY=sk-your-openai-api-key-here
   PORT=3001
   ```

   **Note**: 
   - Translation works without API keys (uses free LibreTranslate)
   - AI summaries require OpenAI API key (graceful fallback if not provided)
   - MongoDB can be local (`mongodb://localhost:27017/healthcare-translation`) or Atlas

4. **Run the application**
   
   Development mode (runs both frontend and backend):
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 🎯 Usage Guide

1. **Select Your Role**: Choose whether you are the Doctor or Patient
2. **Set Languages**: Select the preferred language for both Doctor and Patient
3. **Start Chatting**: Type messages or record audio
4. **View Translations**: Each message shows both original and translated text
5. **Search Conversations**: Use the search panel to find specific keywords
6. **Generate Summary**: Click "Generate Summary" to get AI-powered medical highlights

---

## 🌐 Deployment

### Recommended Platform: Vercel

1. **Prepare for deployment**
   - Ensure `.env` variables are set in Vercel dashboard
   - MongoDB Atlas connection string
   - OpenAI API key

2. **Deploy**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Deploy
   vercel
   ```

3. **Configure**
   - Set environment variables in Vercel dashboard
   - Ensure MongoDB Atlas allows connections from anywhere (0.0.0.0/0)

### Alternative: Railway, Render, or Heroku
The application is compatible with any Node.js hosting platform. Ensure environment variables are configured properly.

---

## 🤖 AI Tools & Resources Leveraged

### Generative AI Usage
- **Google Gemini**: Used extensively for code generation, architecture decisions, and debugging
- **Documentation**: Referenced MDN Web Docs, React documentation, MongoDB documentation
- **Open Source**: Used LibreTranslate (open-source translation) and standard npm packages

### How AI Was Used
1. **Architecture Design**: Planned full-stack structure and API design
2. **Code Generation**: Generated boilerplate code for React components and Express routes
3. **Problem Solving**: Debugged issues with audio recording, MongoDB connections, and CORS
4. **Optimization**: Improved UI/UX and code organization
5. **Documentation**: Structured and formatted this README

---

## ⚠️ Known Limitations & Trade-offs

### Current Limitations

1. **Translation Quality**
   - Uses free LibreTranslate API which may have rate limits
   - Translation accuracy depends on the service
   - Medical terminology may not always translate perfectly
   - **Future Enhancement**: Integrate Google Cloud Translation API for better accuracy

2. **Audio Storage**
   - Currently stores audio files in local file system
   - May have storage limits on some deployment platforms
   - **Future Enhancement**: Migrate to Cloudinary or AWS S3

3. **Real-Time Updates**
   - No WebSocket implementation for live updates between users
   - Requires manual refresh to see other user's messages
   - **Future Enhancement**: Add Socket.io for real-time bidirectional communication

4. **AI Summary**
   - Requires OpenAI API key (costs money)
   - Falls back to basic summary if not configured
   - **Future Enhancement**: Use free alternatives like Hugging Face models

5. **Authentication**
   - No user authentication system
   - Anyone can access any conversation
   - **Future Enhancement**: Add JWT-based authentication

6. **Mobile Experience**
   - Responsive design implemented but not optimized for native mobile apps
   - Audio recording may have browser compatibility issues on some mobile devices

### Design Trade-offs

1. **MongoDB vs PostgreSQL**: Chose MongoDB for faster development and flexible schema
2. **LibreTranslate vs Google Translate**: Chose free option to avoid API key requirements
3. **Local Storage vs Cloud Storage**: Chose local for simplicity, can upgrade later
4. **Monorepo vs Separate Repos**: Kept frontend and backend together for easier deployment

---

## 🧪 Testing

### Manual Testing Checklist

- [x] Create new conversation with different languages
- [x] Send text messages as doctor and patient
- [x] Record and play audio messages
- [x] Search for keywords in conversations
- [x] Generate AI summary
- [x] Refresh page and verify conversation persists
- [x] Test mobile responsive design
- [x] Test with different language combinations

### Browser Compatibility
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari (may have audio recording limitations)

---

## 🎨 UI/UX Highlights

- **Medical Theme**: Professional blue and green color scheme
- **Clear Role Distinction**: Visual differentiation between doctor and patient messages
- **Smooth Animations**: Slide-in effects for new messages
- **Mobile Responsive**: Adapts to all screen sizes
- **Accessibility**: Semantic HTML and keyboard navigation support
- **Loading States**: Clear feedback for async operations

---

## 📈 Future Enhancements

If given more time, I would add:

1. **Real-time Collaboration**: WebSocket integration for live updates
2. **User Authentication**: Secure login system for doctors and patients
3. **Multiple Conversations**: Support for multiple concurrent conversations
4. **Voice-to-Text**: Automatic transcription of audio messages
5. **Export Conversations**: Download conversation history as PDF
6. **Analytics Dashboard**: Track conversation metrics and language usage
7. **Offline Support**: Progressive Web App (PWA) capabilities
8. **Video Calls**: Integrate WebRTC for video consultations
9. **Prescription Templates**: Pre-built medical templates
10. **HIPAA Compliance**: Enhanced security and privacy features

---

## 📝 Development Notes

### Time Breakdown (Approximate)
- Planning & Architecture: 1 hour
- Backend Development: 2 hours
- Frontend Development: 3 hours
- Integration & Testing: 1.5 hours
- Documentation: 1 hour
- Deployment: 0.5 hours
- **Total**: ~9 hours

### Challenges Faced
1. **Audio Recording**: Browser compatibility issues with MediaRecorder API
2. **Translation API**: Finding a free, reliable translation service
3. **MongoDB Connection**: Configuring Atlas for deployment
4. **CORS Issues**: Properly configuring cross-origin requests

### What I Learned
- Integrating multiple APIs in a cohesive application
- Building real-time features with REST APIs
- Handling audio data in the browser
- Deploying full-stack TypeScript applications

---

## 👨‍💻 Author

**Ram Vijay Yadav**

Built with ❤️ for Nao Medical

---

## 📄 License

This project was created as a take-home assignment and is for demonstration purposes only.

---

## 🙏 Acknowledgments

- LibreTranslate for free translation services
- OpenAI for GPT-3.5-turbo API
- MongoDB Atlas for database hosting
- Vercel for deployment platform
- Google Gemini for development assistance

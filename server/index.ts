import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { connectDB } from './lib/db.js';
import { Conversation } from './models/Conversation.js';
import { translateText } from './lib/translation.js';
import { generateSummary } from './lib/ai.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root (parent directory of server)
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Debug: Check if API key is loaded
console.log('🔑 OpenAI API Key loaded:', process.env.OPENAI_API_KEY ? 'YES ✅' : 'NO ❌');
if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'dummy-key') {
    console.warn('⚠️  WARNING: OPENAI_API_KEY not found in .env file!');
}

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration for audio uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, 'audio-' + uniqueSuffix + path.extname(file.originalname));
    },
});

const upload = multer({ storage });

// Connect to database
connectDB();

// Routes

// Create new conversation
app.post('/api/conversations', async (req, res) => {
    try {
        const { doctorLanguage, patientLanguage } = req.body;
        const conversationId = `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        const conversation = new Conversation({
            conversationId,
            doctorLanguage,
            patientLanguage,
            messages: [],
        });

        await conversation.save();
        res.json(conversation);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get conversation by ID
app.get('/api/conversations/:id', async (req, res) => {
    try {
        const conversation = await Conversation.findOne({ conversationId: req.params.id });
        if (!conversation) {
            return res.status(404).json({ error: 'Conversation not found' });
        }
        res.json(conversation);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Add message to conversation
app.post('/api/conversations/:id/messages', async (req, res) => {
    try {
        const { role, text, audioUrl } = req.body;
        const conversation = await Conversation.findOne({ conversationId: req.params.id });

        if (!conversation) {
            return res.status(404).json({ error: 'Conversation not found' });
        }

        // Determine source and target languages
        const sourceLang = role === 'doctor' ? conversation.doctorLanguage : conversation.patientLanguage;
        const targetLang = role === 'doctor' ? conversation.patientLanguage : conversation.doctorLanguage;

        // Translate the message
        const translatedText = await translateText(text, targetLang, sourceLang);

        const message = {
            role,
            originalText: text,
            translatedText,
            audioUrl: audioUrl || null,
            timestamp: new Date(),
        };

        conversation.messages.push(message);
        await conversation.save();

        res.json(message);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Upload audio
app.post('/api/audio/upload', upload.single('audio'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }
        const audioUrl = `/uploads/${req.file.filename}`;
        res.json({ audioUrl });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Search conversations
app.post('/api/search', async (req, res) => {
    try {
        const { query } = req.body;

        const conversations = await Conversation.find({
            $or: [
                { 'messages.originalText': { $regex: query, $options: 'i' } },
                { 'messages.translatedText': { $regex: query, $options: 'i' } },
            ],
        });

        const results = conversations.flatMap((conv) =>
            conv.messages
                .filter(
                    (msg: any) =>
                        msg.originalText.toLowerCase().includes(query.toLowerCase()) ||
                        msg.translatedText.toLowerCase().includes(query.toLowerCase())
                )
                .map((msg: any) => ({
                    conversationId: conv.conversationId,
                    message: msg,
                }))
        );

        res.json(results);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Generate summary
app.post('/api/conversations/:id/summary', async (req, res) => {
    try {
        const conversation = await Conversation.findOne({ conversationId: req.params.id });

        if (!conversation) {
            return res.status(404).json({ error: 'Conversation not found' });
        }

        const summary = await generateSummary(conversation.messages);
        res.json({ summary });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get all conversations (for history)
app.get('/api/conversations', async (req, res) => {
    try {
        const conversations = await Conversation.find().sort({ updatedAt: -1 }).limit(50);
        res.json(conversations);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

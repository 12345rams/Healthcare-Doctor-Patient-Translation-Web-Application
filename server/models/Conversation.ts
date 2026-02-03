import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['doctor', 'patient'],
        required: true,
    },
    originalText: {
        type: String,
        required: true,
    },
    translatedText: {
        type: String,
        required: true,
    },
    audioUrl: {
        type: String,
        default: null,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const conversationSchema = new mongoose.Schema({
    conversationId: {
        type: String,
        required: true,
        unique: true,
    },
    doctorLanguage: {
        type: String,
        required: true,
    },
    patientLanguage: {
        type: String,
        required: true,
    },
    messages: [messageSchema],
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

conversationSchema.pre('save', function (next) {
    this.updatedAt = new Date();
    next();
});

export const Conversation = mongoose.model('Conversation', conversationSchema);

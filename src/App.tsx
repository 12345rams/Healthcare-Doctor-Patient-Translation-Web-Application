import React, { useState, useEffect, useRef } from 'react';
import { MessageBubble } from './components/MessageBubble';
import { AudioRecorder } from './components/AudioRecorder';
import { SearchPanel } from './components/SearchPanel';
import { SummaryPanel } from './components/SummaryPanel';
import { Message, Conversation, LANGUAGES } from './types';
import './index.css';

function App() {
    const [role, setRole] = useState<'doctor' | 'patient'>('doctor');
    const [doctorLanguage, setDoctorLanguage] = useState('en');
    const [patientLanguage, setPatientLanguage] = useState('es');
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [messageText, setMessageText] = useState('');
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Load saved conversation from localStorage
        const savedConvId = localStorage.getItem('conversationId');
        if (savedConvId) {
            loadConversation(savedConvId);
        }
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const createConversation = async () => {
        try {
            const response = await fetch('/api/conversations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ doctorLanguage, patientLanguage }),
            });
            const data: Conversation = await response.json();
            setConversationId(data.conversationId);
            localStorage.setItem('conversationId', data.conversationId);
            setMessages([]);
            return data.conversationId;
        } catch (error) {
            console.error('Error creating conversation:', error);
            alert('Failed to create conversation');
            return null;
        }
    };

    const loadConversation = async (convId: string) => {
        try {
            const response = await fetch(`/api/conversations/${convId}`);
            const data: Conversation = await response.json();
            setConversationId(data.conversationId);
            setMessages(data.messages);
            setDoctorLanguage(data.doctorLanguage);
            setPatientLanguage(data.patientLanguage);
        } catch (error) {
            console.error('Error loading conversation:', error);
            // If conversation not found, create a new one
            localStorage.removeItem('conversationId');
        }
    };

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageText.trim() && !audioUrl) return;

        let currentConvId = conversationId;
        if (!currentConvId) {
            currentConvId = await createConversation();
            if (!currentConvId) return;
        }

        setLoading(true);
        try {
            const response = await fetch(`/api/conversations/${currentConvId}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    role,
                    text: messageText,
                    audioUrl,
                }),
            });

            const newMessage: Message = await response.json();
            setMessages((prev) => [...prev, newMessage]);
            setMessageText('');
            setAudioUrl(null);
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query: string) => {
        try {
            const response = await fetch('/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query }),
            });
            const results = await response.json();
            setSearchResults(results);
        } catch (error) {
            console.error('Error searching:', error);
            alert('Search failed');
        }
    };

    const startNewConversation = async () => {
        localStorage.removeItem('conversationId');
        setConversationId(null);
        setMessages([]);
        setSearchResults([]);
        await createConversation();
    };

    return (
        <div className="app">
            <header className="header">
                <h1>🏥 Healthcare Translation App</h1>
                <p>Real-time doctor-patient translation with AI-powered summaries</p>
            </header>

            <div className="main-container">
                <div className="chat-section">
                    <div className="messages-container">
                        {messages.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">💬</div>
                                <p>No messages yet. Start a conversation!</p>
                            </div>
                        ) : (
                            messages.map((msg, index) => <MessageBubble key={index} message={msg} />)
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="input-section">
                        <form onSubmit={sendMessage}>
                            <div className="input-container">
                                <div className="input-wrapper">
                                    <textarea
                                        className="message-input"
                                        placeholder={`Type your message as ${role}...`}
                                        value={messageText}
                                        onChange={(e) => setMessageText(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                sendMessage(e);
                                            }
                                        }}
                                    />
                                    <AudioRecorder onAudioRecorded={setAudioUrl} />
                                    {audioUrl && (
                                        <div style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>
                                            ✓ Audio recorded
                                        </div>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading || (!messageText.trim() && !audioUrl)}
                                >
                                    {loading ? 'Sending...' : 'Send'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="sidebar">
                    <div className="card">
                        <h3>⚙️ Settings</h3>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                Your Role
                            </label>
                            <div className="role-selector">
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'doctor' ? 'active' : ''}`}
                                    onClick={() => setRole('doctor')}
                                >
                                    👨‍⚕️ Doctor
                                </button>
                                <button
                                    type="button"
                                    className={`role-btn ${role === 'patient' ? 'active' : ''}`}
                                    onClick={() => setRole('patient')}
                                >
                                    🧑 Patient
                                </button>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                Doctor's Language
                            </label>
                            <select
                                className="language-select"
                                value={doctorLanguage}
                                onChange={(e) => setDoctorLanguage(e.target.value)}
                            >
                                {Object.entries(LANGUAGES).map(([code, name]) => (
                                    <option key={code} value={code}>
                                        {name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                Patient's Language
                            </label>
                            <select
                                className="language-select"
                                value={patientLanguage}
                                onChange={(e) => setPatientLanguage(e.target.value)}
                            >
                                {Object.entries(LANGUAGES).map(([code, name]) => (
                                    <option key={code} value={code}>
                                        {name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={startNewConversation}
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                        >
                            🔄 New Conversation
                        </button>
                    </div>

                    <SearchPanel onSearch={handleSearch} results={searchResults} />
                    <SummaryPanel conversationId={conversationId} />
                </div>
            </div>
        </div>
    );
}

export default App;

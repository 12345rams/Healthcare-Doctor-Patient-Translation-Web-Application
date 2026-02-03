import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const formatTime = (date: Date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className={`message ${message.role}`}>
            <div className="message-bubble">
                <div className="message-role">{message.role}</div>
                <div className="message-text">{message.originalText}</div>
                <div className="message-translated">
                    Translation: {message.translatedText}
                </div>
                {message.audioUrl && (
                    <div className="audio-player">
                        <audio controls src={message.audioUrl}>
                            Your browser does not support the audio element.
                        </audio>
                    </div>
                )}
            </div>
            <div className="message-time">{formatTime(message.timestamp)}</div>
        </div>
    );
};

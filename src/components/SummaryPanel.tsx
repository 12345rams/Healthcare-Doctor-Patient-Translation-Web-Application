import React, { useState } from 'react';

interface SummaryPanelProps {
    conversationId: string | null;
}

export const SummaryPanel: React.FC<SummaryPanelProps> = ({ conversationId }) => {
    const [summary, setSummary] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const generateSummary = async () => {
        if (!conversationId) {
            alert('Please start a conversation first');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`/api/conversations/${conversationId}/summary`, {
                method: 'POST',
            });
            const data = await response.json();
            setSummary(data.summary);
        } catch (error) {
            console.error('Error generating summary:', error);
            alert('Failed to generate summary');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h3>📋 AI Summary</h3>
            <button
                onClick={generateSummary}
                className="btn btn-primary"
                disabled={loading || !conversationId}
                style={{ width: '100%', marginBottom: '1rem' }}
            >
                {loading ? 'Generating...' : 'Generate Summary'}
            </button>

            {summary && (
                <div className="summary-content">
                    {summary.split('\n').map((line, index) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                            return <strong key={index}>{line.replace(/\*\*/g, '')}</strong>;
                        }
                        return line ? <p key={index}>{line}</p> : <br key={index} />;
                    })}
                </div>
            )}
        </div>
    );
};

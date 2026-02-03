import React, { useState } from 'react';

interface SearchPanelProps {
    onSearch: (query: string) => void;
    results: any[];
}

export const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, results }) => {
    const [query, setQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    const highlightText = (text: string, query: string) => {
        if (!query) return text;

        const parts = text.split(new RegExp(`(${query})`, 'gi'));
        return parts.map((part, index) =>
            part.toLowerCase() === query.toLowerCase() ? (
                <mark key={index}>{part}</mark>
            ) : (
                part
            )
        );
    };

    return (
        <div className="card">
            <h3>🔍 Search Conversations</h3>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search keywords..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Search
                </button>
            </form>

            {results.length > 0 && (
                <div className="search-results">
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                        Found {results.length} result{results.length !== 1 ? 's' : ''}
                    </p>
                    {results.map((result, index) => (
                        <div key={index} className="search-result">
                            <div style={{ fontWeight: 600, marginBottom: '0.25rem', textTransform: 'uppercase', fontSize: '0.8rem' }}>
                                {result.message.role}
                            </div>
                            <div>{highlightText(result.message.originalText, query)}</div>
                            {result.message.translatedText && (
                                <div style={{ fontSize: '0.85rem', opacity: 0.7, marginTop: '0.25rem', fontStyle: 'italic' }}>
                                    {highlightText(result.message.translatedText, query)}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

import React, { useState } from 'react';
import {
    Clock,
    FileText,
    GitBranch,
    User,
    Copy,
    Check,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import './History.css';

const History = ({ history }) => {
    const [expandedItems, setExpandedItems] = useState(new Set());
    const [copiedItems, setCopiedItems] = useState(new Set());

    const toggleExpanded = (id) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedItems(newExpanded);
    };

    const handleCopy = async (id, text) => {
        await navigator.clipboard.writeText(text);
        const newCopied = new Set(copiedItems);
        newCopied.add(id);
        setCopiedItems(newCopied);

        setTimeout(() => {
            setCopiedItems(prev => {
                const updated = new Set(prev);
                updated.delete(id);
                return updated;
            });
        }, 2000);
    };

    const getActionIcon = (action) => {
        switch (action.toLowerCase()) {
            case 'summarize':
            case 'improve tone':
            case 'professional rewrite':
            case 'bullet points':
                return FileText;
            case 'decision analysis':
                return GitBranch;
            case 'resume bullet improvement':
                return User;
            default:
                return Clock;
        }
    };

    const formatTimestamp = (timestamp) => {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    if (history.length === 0) {
        return (
            <div className="history-empty">
                <div className="empty-state">
                    <Clock size={48} className="empty-icon" />
                    <h3>No History Yet</h3>
                    <p>Your AI interactions will appear here. Try using the Smart Text Lab, Decision Helper, or Resume Improver to get started.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="history">
            <div className="history-container">
                <div className="history-header">
                    <div className="header-content">
                        <Clock size={20} className="header-icon" />
                        <div>
                            <h2>History</h2>
                            <p>{history.length} AI interaction{history.length !== 1 ? 's' : ''}</p>
                        </div>
                    </div>
                </div>

                <div className="history-list">
                    {history.map((item) => {
                        const IconComponent = getActionIcon(item.action);
                        const isExpanded = expandedItems.has(item.id);
                        const isCopied = copiedItems.has(item.id);

                        return (
                            <div key={item.id} className="history-item fade-in">
                                <div className="item-header" onClick={() => toggleExpanded(item.id)}>
                                    <div className="item-info">
                                        <div className="item-icon">
                                            <IconComponent size={16} />
                                        </div>
                                        <div className="item-details">
                                            <h4 className="item-action">{item.action}</h4>
                                            <span className="item-timestamp">
                                                {formatTimestamp(item.timestamp)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="item-controls">
                                        <button
                                            className={`copy-btn ${isCopied ? 'copied' : ''}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleCopy(item.id, item.output);
                                            }}
                                        >
                                            {isCopied ? (
                                                <Check size={14} />
                                            ) : (
                                                <Copy size={14} />
                                            )}
                                        </button>
                                        <button className="expand-btn">
                                            {isExpanded ? (
                                                <ChevronUp size={16} />
                                            ) : (
                                                <ChevronDown size={16} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {isExpanded && (
                                    <div className="item-content slide-in">
                                        <div className="content-section">
                                            <div className="section-header">
                                                <span className="section-label">Input</span>
                                            </div>
                                            <div className="content-text input-text">
                                                {item.input}
                                            </div>
                                        </div>

                                        <div className="content-section">
                                            <div className="section-header">
                                                <span className="section-label">AI Output</span>
                                                <button
                                                    className={`section-copy-btn ${isCopied ? 'copied' : ''}`}
                                                    onClick={() => handleCopy(item.id, item.output)}
                                                >
                                                    {isCopied ? (
                                                        <>
                                                            <Check size={12} />
                                                            <span>Copied!</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Copy size={12} />
                                                            <span>Copy</span>
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                            <div className="content-text output-text">
                                                {item.output}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default History;
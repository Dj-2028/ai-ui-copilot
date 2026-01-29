import React, { useState } from 'react';
import {
    Sparkles,
    FileText,
    Zap,
    List,
    Copy,
    Check,
    Loader2
} from 'lucide-react';
import './SmartTextLab.css';

const SmartTextLab = ({ onAddToHistory }) => {
    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [activeAction, setActiveAction] = useState('');
    const [copied, setCopied] = useState(false);

    const actions = [
        {
            id: 'summarize',
            label: 'Summarize',
            icon: FileText,
            description: 'Create a concise summary'
        },
        {
            id: 'improve-tone',
            label: 'Improve Tone',
            icon: Sparkles,
            description: 'Enhance writing style'
        },
        {
            id: 'professional-rewrite',
            label: 'Professional Rewrite',
            icon: Zap,
            description: 'Make it more professional'
        },
        {
            id: 'bullet-points',
            label: 'Bullet Points',
            icon: List,
            description: 'Convert to bullet format'
        }
    ];

    const handleAction = async (actionId) => {
        if (!inputText.trim()) return;

        setIsLoading(true);
        setActiveAction(actionId);
        setOutputText('');

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        const mockOutputs = {
            'summarize': `Summary: ${inputText.slice(0, 100)}... [This is a simulated AI summary of your text]`,
            'improve-tone': `Improved: ${inputText.replace(/\b\w/g, l => l.toUpperCase())} [Enhanced with better tone and clarity]`,
            'professional-rewrite': `Professional Version: ${inputText} [Rewritten with professional language and structure]`,
            'bullet-points': `• ${inputText.split('.').filter(s => s.trim()).join('\n• ')} [Converted to bullet point format]`
        };

        const result = mockOutputs[actionId] || 'AI processing complete.';
        setOutputText(result);

        onAddToHistory(
            actions.find(a => a.id === actionId)?.label || actionId,
            inputText,
            result
        );

        setIsLoading(false);
        setActiveAction('');
    };

    const handleCopy = async () => {
        if (outputText) {
            await navigator.clipboard.writeText(outputText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="smart-text-lab">
            <div className="text-lab-container">
                <div className="input-section">
                    <div className="input-card">
                        <div className="card-header">
                            <h3>Input Text</h3>
                            <span className="text-count">{inputText.length} characters</span>
                        </div>
                        <textarea
                            className="text-input"
                            placeholder="Paste your text here to enhance it with AI. Try pasting an email, article, or any content you'd like to improve..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            rows={8}
                        />
                    </div>

                    <div className="actions-grid">
                        {actions.map((action) => {
                            const IconComponent = action.icon;
                            const isActive = activeAction === action.id;
                            const isDisabled = !inputText.trim() || isLoading;

                            return (
                                <button
                                    key={action.id}
                                    className={`action-button ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
                                    onClick={() => handleAction(action.id)}
                                    disabled={isDisabled}
                                >
                                    <div className="action-content">
                                        {isActive && isLoading ? (
                                            <Loader2 size={20} className="action-icon spinning" />
                                        ) : (
                                            <IconComponent size={20} className="action-icon" />
                                        )}
                                        <div className="action-text">
                                            <span className="action-label">{action.label}</span>
                                            <span className="action-description">{action.description}</span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {(outputText || isLoading) && (
                    <div className="output-section fade-in">
                        <div className="output-card">
                            <div className="card-header">
                                <h3>AI Output</h3>
                                <button
                                    className={`copy-button ${copied ? 'copied' : ''}`}
                                    onClick={handleCopy}
                                    disabled={!outputText}
                                >
                                    {copied ? (
                                        <>
                                            <Check size={16} />
                                            <span>Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={16} />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            {isLoading ? (
                                <div className="loading-skeleton">
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line short"></div>
                                </div>
                            ) : (
                                <div className="output-content">
                                    <p>{outputText}</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SmartTextLab;
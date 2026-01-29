import React, { useState } from 'react';
import {
    User,
    Sparkles,
    Copy,
    Check,
    Loader2,
    ArrowRight,
    TrendingUp
} from 'lucide-react';
import './ResumeImprover.css';

const ResumeImprover = ({ onAddToHistory }) => {
    const [inputBullet, setInputBullet] = useState('');
    const [improvedBullet, setImprovedBullet] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const [improvements, setImprovements] = useState([]);

    const improveBullet = async () => {
        if (!inputBullet.trim()) return;

        setIsLoading(true);
        setImprovedBullet('');
        setImprovements([]);

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 2500));

        const mockImprovement = {
            original: inputBullet,
            improved: `Spearheaded ${inputBullet.toLowerCase()} resulting in 25% efficiency improvement and $50K cost savings through strategic implementation of automated processes and cross-functional collaboration`,
            improvements: [
                'Added quantifiable metrics (25% efficiency, $50K savings)',
                'Used strong action verb "Spearheaded"',
                'Included impact and methodology',
                'Enhanced with professional terminology'
            ]
        };

        setImprovedBullet(mockImprovement.improved);
        setImprovements(mockImprovement.improvements);

        onAddToHistory(
            'Resume Bullet Improvement',
            inputBullet,
            mockImprovement.improved
        );

        setIsLoading(false);
    };

    const handleCopy = async () => {
        if (improvedBullet) {
            await navigator.clipboard.writeText(improvedBullet);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const exampleBullets = [
        "Managed a team of developers",
        "Worked on improving website performance",
        "Helped with customer support issues",
        "Created reports for management"
    ];

    const handleExampleClick = (example) => {
        setInputBullet(example);
    };

    return (
        <div className="resume-improver">
            <div className="improver-container">
                <div className="input-section">
                    <div className="input-card">
                        <div className="card-header">
                            <div className="header-content">
                                <User size={20} className="header-icon" />
                                <div>
                                    <h3>Resume Bullet Point</h3>
                                    <p>Paste your current bullet point to enhance it</p>
                                </div>
                            </div>
                        </div>

                        <textarea
                            className="bullet-input"
                            placeholder="Enter your resume bullet point here. For example: 'Managed a team of 5 developers on various projects...'"
                            value={inputBullet}
                            onChange={(e) => setInputBullet(e.target.value)}
                            rows={4}
                        />

                        <div className="examples-section">
                            <h4>Try these examples:</h4>
                            <div className="examples-grid">
                                {exampleBullets.map((example, index) => (
                                    <button
                                        key={index}
                                        className="example-bullet"
                                        onClick={() => handleExampleClick(example)}
                                    >
                                        {example}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            className={`improve-btn ${inputBullet.trim() ? 'ready' : 'disabled'}`}
                            onClick={improveBullet}
                            disabled={!inputBullet.trim() || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={20} className="spinning" />
                                    Improving Bullet...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Improve Bullet Point
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {(improvedBullet || isLoading) && (
                    <div className="output-section fade-in">
                        {isLoading ? (
                            <div className="loading-card">
                                <div className="loading-header">
                                    <TrendingUp size={24} className="loading-icon pulse" />
                                    <h3>Enhancing your bullet point...</h3>
                                    <p>Adding metrics, impact, and professional language</p>
                                </div>
                                <div className="loading-skeleton">
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line"></div>
                                    <div className="skeleton-line short"></div>
                                </div>
                            </div>
                        ) : (
                            <div className="result-card">
                                <div className="card-header">
                                    <div className="header-content">
                                        <Sparkles size={20} className="header-icon improved" />
                                        <div>
                                            <h3>Improved Version</h3>
                                            <p>Professional, quantified, and impactful</p>
                                        </div>
                                    </div>
                                    <button
                                        className={`copy-button ${copied ? 'copied' : ''}`}
                                        onClick={handleCopy}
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

                                <div className="comparison-section">
                                    <div className="before-after">
                                        <div className="before">
                                            <div className="section-label">
                                                <span className="label-text">Before</span>
                                            </div>
                                            <div className="bullet-content original">
                                                {inputBullet}
                                            </div>
                                        </div>

                                        <div className="arrow-container">
                                            <ArrowRight size={20} className="arrow-icon" />
                                        </div>

                                        <div className="after">
                                            <div className="section-label">
                                                <span className="label-text">After</span>
                                            </div>
                                            <div className="bullet-content improved">
                                                {improvedBullet}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {improvements.length > 0 && (
                                    <div className="improvements-section">
                                        <h4>What we improved:</h4>
                                        <ul className="improvements-list">
                                            {improvements.map((improvement, index) => (
                                                <li key={index} className="improvement-item slide-in">
                                                    <Check size={16} className="improvement-check" />
                                                    <span>{improvement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeImprover;
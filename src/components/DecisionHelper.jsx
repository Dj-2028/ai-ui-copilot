/*
 * Using .jsx extension for React components containing JSX syntax
 * This provides better IDE support, syntax highlighting, and follows React best practices
 */
import React, { useState } from 'react';
import {
    Plus,
    X,
    CheckCircle,
    XCircle,
    Lightbulb,
    Loader2,
    GitBranch
} from 'lucide-react';
import './DecisionHelper.css';

const DecisionHelper = ({ onAddToHistory }) => {
    const [problem, setProblem] = useState('');
    const [options, setOptions] = useState([
        { id: 1, value: '' },
        { id: 2, value: '' }
    ]);
    const [analysis, setAnalysis] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [nextId, setNextId] = useState(3);

    // FIXED: Proper option management with unique IDs
    const addOption = () => {
        if (options.length < 8) { // Reasonable limit
            const newOption = { id: nextId, value: '' };
            setOptions(prev => [...prev, newOption]);
            setNextId(prev => prev + 1);
        }
    };

    const removeOption = (idToRemove) => {
        if (options.length > 2) {
            setOptions(prev => prev.filter(option => option.id !== idToRemove));
        }
    };

    const updateOption = (id, value) => {
        setOptions(prev =>
            prev.map(option =>
                option.id === id ? { ...option, value } : option
            )
        );
    };

    const analyzeDecision = async () => {
        const validOptions = options.filter(opt => opt.value.trim());
        if (!problem.trim() || validOptions.length < 2) return;

        setIsLoading(true);
        setAnalysis(null);

        // Enhanced AI simulation with typing effect
        await new Promise(resolve => setTimeout(resolve, 3000));

        const mockAnalysis = {
            problem: problem,
            options: validOptions.map((option, index) => ({
                name: option.value,
                pros: [
                    `Strategic advantage for ${option.value}`,
                    `Positive long-term impact`,
                    `Aligns with core objectives`
                ],
                cons: [
                    `Potential implementation challenges`,
                    `Resource allocation considerations`,
                    `Risk factors to monitor`
                ],
                score: Math.floor(Math.random() * 30) + 70 // Random score 70-100
            })),
            recommendation: {
                choice: validOptions[0].value,
                reasoning: `Based on comprehensive analysis, ${validOptions[0].value} emerges as the optimal choice. This option demonstrates the strongest alignment with your objectives while maintaining manageable risk levels. Consider the implementation timeline and resource requirements when proceeding.`
            }
        };

        setAnalysis(mockAnalysis);

        onAddToHistory(
            'Decision Analysis',
            `Problem: ${problem}\nOptions: ${validOptions.map(opt => opt.value).join(', ')}`,
            `Recommended: ${mockAnalysis.recommendation.choice}`
        );

        setIsLoading(false);
    };

    const canAnalyze = problem.trim() && options.filter(opt => opt.value.trim()).length >= 2;

    return (
        <div className="decision-helper">
            <div className="decision-container">
                <div className="input-section">
                    <div className="problem-card card-hover-effect">
                        <div className="card-header">
                            <h3>What decision are you facing?</h3>
                        </div>
                        <textarea
                            className="problem-input enhanced-input"
                            placeholder="Describe the decision you need to make. Be specific about your situation, constraints, and what you're trying to achieve..."
                            value={problem}
                            onChange={(e) => setProblem(e.target.value)}
                            rows={4}
                        />
                    </div>

                    <div className="options-card card-hover-effect">
                        <div className="card-header">
                            <h3>Your Options</h3>
                            <button
                                className={`add-option-btn ${options.length >= 8 ? 'disabled' : ''}`}
                                onClick={addOption}
                                disabled={options.length >= 8}
                            >
                                <Plus size={16} />
                                Add Option
                            </button>
                        </div>

                        <div className="options-list">
                            {options.map((option, index) => (
                                <div key={option.id} className="option-item option-slide-in">
                                    <div className="option-number">{index + 1}</div>
                                    <input
                                        type="text"
                                        className="option-input enhanced-input"
                                        placeholder={`Option ${index + 1}: Describe this choice...`}
                                        value={option.value}
                                        onChange={(e) => updateOption(option.id, e.target.value)}
                                    />
                                    {options.length > 2 && (
                                        <button
                                            className="remove-option-btn remove-hover-effect"
                                            onClick={() => removeOption(option.id)}
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            className={`analyze-btn ${canAnalyze ? 'ready pulse-ready' : 'disabled'}`}
                            onClick={analyzeDecision}
                            disabled={!canAnalyze || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={20} className="spinning" />
                                    <span className="thinking-text">Analyzing Decision</span>
                                    <span className="thinking-dots">...</span>
                                </>
                            ) : (
                                <>
                                    <GitBranch size={20} />
                                    Analyze Decision
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {(analysis || isLoading) && (
                    <div className="analysis-section analysis-fade-in">
                        {isLoading ? (
                            <div className="analysis-loading">
                                <div className="loading-header">
                                    <Loader2 size={24} className="spinning" />
                                    <h3>AI is thinking...</h3>
                                    <p className="loading-subtext">Analyzing your options and weighing the pros and cons</p>
                                </div>
                                <div className="enhanced-loading-skeleton">
                                    <div className="skeleton-line skeleton-animate"></div>
                                    <div className="skeleton-line skeleton-animate" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="skeleton-line short skeleton-animate" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        ) : analysis && (
                            <div className="analysis-results">
                                <div className="options-analysis">
                                    {analysis.options.map((option, index) => (
                                        <div key={index} className="option-analysis-card result-card-animate" style={{ animationDelay: `${index * 0.1}s` }}>
                                            <div className="option-header">
                                                <h4>{option.name}</h4>
                                                <div className="option-score">
                                                    <span className="score-value score-animate">{option.score}</span>
                                                    <span className="score-label">Score</span>
                                                </div>
                                            </div>

                                            <div className="pros-cons">
                                                <div className="pros-section">
                                                    <div className="section-header">
                                                        <CheckCircle size={16} className="pros-icon" />
                                                        <span>Pros</span>
                                                    </div>
                                                    <ul className="pros-list">
                                                        {option.pros.map((pro, i) => (
                                                            <li key={i} className="list-item-animate" style={{ animationDelay: `${(index * 0.1) + (i * 0.05)}s` }}>{pro}</li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <div className="cons-section">
                                                    <div className="section-header">
                                                        <XCircle size={16} className="cons-icon" />
                                                        <span>Cons</span>
                                                    </div>
                                                    <ul className="cons-list">
                                                        {option.cons.map((con, i) => (
                                                            <li key={i} className="list-item-animate" style={{ animationDelay: `${(index * 0.1) + (i * 0.05) + 0.15}s` }}>{con}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="recommendation-card recommendation-glow">
                                    <div className="recommendation-header">
                                        <Lightbulb size={20} className="recommendation-icon recommendation-pulse" />
                                        <h3>AI Recommendation</h3>
                                    </div>
                                    <div className="recommended-choice">
                                        <strong>Recommended: {analysis.recommendation.choice}</strong>
                                    </div>
                                    <p className="recommendation-reasoning typing-effect">
                                        {analysis.recommendation.reasoning}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DecisionHelper;
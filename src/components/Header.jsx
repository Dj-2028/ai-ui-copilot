/*
 * Using .jsx extension for React components containing JSX syntax
 * This provides better IDE support, syntax highlighting, and follows React best practices
 */
import React, { useState, useEffect } from 'react';
import { User, Sparkles } from 'lucide-react';
import './Header.css';

const Header = ({ activeTab }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getPageInfo = () => {
        switch (activeTab) {
            case 'smart-text-lab':
                return {
                    title: 'Smart Text Lab',
                    description: 'Transform your writing with AI-powered enhancements'
                };
            case 'decision-helper':
                return {
                    title: 'Decision Helper',
                    description: 'Make informed decisions with structured analysis'
                };
            case 'resume-improver':
                return {
                    title: 'Resume Improver',
                    description: 'Enhance your resume bullets for maximum impact'
                };
            case 'history':
                return {
                    title: 'History',
                    description: 'Review your previous AI interactions and results'
                };
            default:
                return {
                    title: 'AI UI Copilot',
                    description: 'Your intelligent frontend assistant'
                };
        }
    };

    const { title, description } = getPageInfo();

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="header-content">
                <div className="header-left">
                    <div className="page-title-section">
                        <h1 className="page-title page-title-animate">{title}</h1>
                        <p className="page-description page-description-animate">{description}</p>
                    </div>
                    <div className="ai-indicator">
                        <Sparkles size={16} className="ai-icon ai-sparkle" />
                        <span className="ai-text">AI Active</span>
                    </div>
                </div>

                <div className="header-right">
                    <div className="profile-section">
                        <div className="profile-avatar">
                            <User size={18} />
                        </div>
                        <div className="profile-info">
                            <span className="profile-name">You</span>
                            <span className="profile-status">Premium</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
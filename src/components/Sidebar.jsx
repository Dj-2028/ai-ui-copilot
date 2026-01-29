import React from 'react';
import {
    FileText,
    GitBranch,
    User,
    Clock,
    Sparkles
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange }) => {
    const navigationItems = [
        {
            id: 'smart-text-lab',
            label: 'Smart Text Lab',
            icon: FileText,
            description: 'Enhance your writing'
        },
        {
            id: 'decision-helper',
            label: 'Decision Helper',
            icon: GitBranch,
            description: 'Make better choices'
        },
        {
            id: 'resume-improver',
            label: 'Resume Improver',
            icon: User,
            description: 'Polish your resume'
        },
        {
            id: 'history',
            label: 'History',
            icon: Clock,
            description: 'View past actions'
        }
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <div className="logo-icon">
                        <Sparkles className="sparkles-icon glow" size={24} />
                    </div>
                    <div className="logo-text">
                        <h1>AI UI Copilot</h1>
                        <p>Frontend Intelligence</p>
                    </div>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navigationItems.map((item) => {
                    const IconComponent = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                        <button
                            key={item.id}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                            onClick={() => onTabChange(item.id)}
                        >
                            <div className="nav-item-content">
                                <IconComponent size={20} className="nav-icon" />
                                <div className="nav-text">
                                    <span className="nav-label">{item.label}</span>
                                    <span className="nav-description">{item.description}</span>
                                </div>
                            </div>
                            {isActive && <div className="active-indicator" />}
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="ai-status">
                    <div className="status-indicator pulse" />
                    <span>AI Ready</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
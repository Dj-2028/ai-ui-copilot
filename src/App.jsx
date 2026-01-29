import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import SmartTextLab from './components/SmartTextLab.jsx';
import DecisionHelper from './components/DecisionHelper.jsx';
import ResumeImprover from './components/ResumeImprover.jsx';
import History from './components/History.jsx';
import './App.css';

function App() {
    const [activeTab, setActiveTab] = useState('smart-text-lab');
    const [history, setHistory] = useState([]);

    const addToHistory = (action, input, output) => {
        const historyItem = {
            id: Date.now(),
            timestamp: new Date(),
            action,
            input,
            output
        };
        setHistory(prev => [historyItem, ...prev]);
    };

    const renderActiveComponent = () => {
        switch (activeTab) {
            case 'smart-text-lab':
                return <SmartTextLab onAddToHistory={addToHistory} />;
            case 'decision-helper':
                return <DecisionHelper onAddToHistory={addToHistory} />;
            case 'resume-improver':
                return <ResumeImprover onAddToHistory={addToHistory} />;
            case 'history':
                return <History history={history} />;
            default:
                return <SmartTextLab onAddToHistory={addToHistory} />;
        }
    };

    return (
        <div className="app">
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="main-content">
                <Header activeTab={activeTab} />
                <div className="content-area">
                    {renderActiveComponent()}
                </div>
            </div>
        </div>
    );
}

export default App;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ErrorBoundary from './components/ErrorBoundary';
import CyberGrid from './components/CyberGrid';

function App() {
    return (
        <div className="app-container min-h-screen bg-[#020617] text-cyan-50 relative selection:bg-cyan-500 selection:text-black font-mono">
            <CyberGrid />
            <ErrorBoundary>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </ErrorBoundary>
        </div>
    );
}

export default App;

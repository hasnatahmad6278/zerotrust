import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-cyber-dark text-cyber-warn font-mono p-4">
                    <div className="glass-panel p-8 max-w-lg w-full text-center border-cyber-warn/50">
                        <h1 className="text-3xl font-bold mb-4 drop-shadow-[0_0_10px_rgba(255,0,60,0.8)]">SYSTEM FAILURE DETECTED</h1>
                        <p className="mb-6">A critical module has crashed. Please reboot the interface.</p>
                        <button
                            className="px-6 py-2 bg-cyber-warn/20 hover:bg-cyber-warn/40 text-cyber-warn border border-cyber-warn/50 rounded transition-all"
                            onClick={() => window.location.reload()}
                        >
                            REBOOT SYSTEM
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;

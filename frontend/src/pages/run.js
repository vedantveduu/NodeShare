import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useMutation, useConvex } from "convex/react";
import { api } from "../api";
import logo from './img/logo.png';
import "@fontsource/source-code-pro";

export default function Run() {
    const location = useLocation();
    const navigate = useNavigate();
    const convex = useConvex();

    // Get selected computer from navigation state
    const computer = location.state?.computer;

    const [code, setCode] = useState('print("Hello World")');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);

    // Redirect if no computer selected
    useEffect(() => {
        if (!computer) {
            // navigate('/select'); // Commented out for dev/testing ease if state is lost
        }
    }, [computer, navigate]);

    const requestCompute = useMutation(api.requestSpecifiedAvailableCompute);

    const handleRun = async () => {
        if (!computer) {
            alert("No computer selected");
            return;
        }

        setIsRunning(true);
        setOutput("Initializing remote environment...\nExecuting script...");

        try {
            // 1. Send request to backend
            const result = await requestCompute({
                host_id: computer.host_id,
                client_id: "user_client", // TODO: Get actual user ID
                code: code,
                requirements: ["numpy"] // Default requirement for now
            });

            console.log("Request sent, ID:", result._id);

            // 2. Poll for result
            const pollInterval = setInterval(async () => {
                const jobOutput = await convex.query(api.getJobOutput, { request_id: result._id });

                if (jobOutput !== undefined && jobOutput !== null && jobOutput !== "") {
                    clearInterval(pollInterval);
                    setOutput(jobOutput);
                    setIsRunning(false);
                }
            }, 1000); // Check every second

            // Timeout after 60 seconds
            setTimeout(() => {
                clearInterval(pollInterval);
                if (isRunning) {
                    setOutput(prev => prev + "\n\nError: Operation timed out.");
                    setIsRunning(false);
                }
            }, 60000);

        } catch (error) {
            console.error("Run error:", error);
            setOutput("Error: " + error.message);
            setIsRunning(false);
        }
    };

    return (
        <div className="container" style={{ padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={logo} alt="Logo" style={{ height: '30px' }} />
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', fontFamily: 'var(--font-display)', color: 'white' }}>Nodeshare IDE</span>
                </Link>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    {computer && (
                        <div className="glass-card" style={{ padding: '5px 15px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 5px #00ff88' }}></div>
                            Connected: {computer.operating_system}
                        </div>
                    )}
                    <button
                        onClick={handleRun}
                        disabled={isRunning}
                        className="btn-primary"
                        style={{ padding: '10px 30px', opacity: isRunning ? 0.7 : 1 }}
                    >
                        {isRunning ? "Running..." : "Run Code"}
                    </button>
                </div>
            </nav>

            <div className="glass-panel" style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', padding: '0' }}>
                {/* Editor Side */}
                <div style={{ borderRight: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
                    <div style={{
                        background: 'rgba(0,0,0,0.2)',
                        padding: '10px 20px',
                        fontSize: '0.9rem',
                        color: 'var(--text-muted)',
                        borderBottom: '1px solid var(--glass-border)',
                        fontFamily: "'Source Code Pro', monospace"
                    }}>
                        main.py
                    </div>
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Write your Python code here..."
                        style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            resize: 'none',
                            padding: '20px',
                            color: '#d4d4d4', // VS Code default text color
                            fontFamily: "'Source Code Pro', monospace",
                            fontSize: '14px',
                            lineHeight: '1.5',
                            outline: 'none',
                            whiteSpace: 'pre'
                        }}
                        spellCheck="false"
                    ></textarea>
                </div>

                {/* Terminal Side */}
                <div style={{ display: 'flex', flexDirection: 'column', background: '#0c0c0c' }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        padding: '10px 20px',
                        fontSize: '0.9rem',
                        color: 'var(--text-muted)',
                        borderBottom: '1px solid var(--glass-border)',
                        fontFamily: "'Source Code Pro', monospace",
                        display: 'flex',
                        justifyContent: 'space-between'
                    }}>
                        <span>Terminal Output</span>
                        {isRunning && <span style={{ color: 'var(--accent-cyan)' }}>Exec...</span>}
                    </div>
                    <div style={{
                        flex: 1,
                        padding: '20px',
                        fontFamily: "'Source Code Pro', monospace",
                        fontSize: '14px',
                        color: '#cccccc',
                        whiteSpace: 'pre-wrap',
                        overflowY: 'auto'
                    }}>
                        {output || <span style={{ color: '#555' }}>// Output will appear here...</span>}
                    </div>
                </div>
            </div>
        </div>
    );
};

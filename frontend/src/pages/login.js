import React, { useState } from 'react';
import { useConvex } from "convex/react";
import { api } from "../api";
import { Link, useNavigate } from 'react-router-dom';
import logo from './img/logo.png';
import eye from './img/eye.png'; // We'll keep the image for now, or could replace with an icon

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const convex = useConvex();
    const navigate = useNavigate();

    const handleDebug = async () => {
        try {
            const result = await convex.query(api.debugUser);
            console.log("Debug Result:", result);
            alert("User 's' Debug: " + JSON.stringify(result, null, 2));
        } catch (error) {
            console.error("Debug Error:", error);
            alert("Debug Error: " + error.message);
        }
    };

    const handleSignIn = async (event) => {
        event.preventDefault();
        try {
            const user = await convex.query(api.login, { username, password });
            if (user) {
                console.log("Login successful:", user);
                navigate('/select');
            } else {
                alert("Invalid username or password");
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("An error occurred during login");
        }
    };

    return (
        <div className="flex-center" style={{ minHeight: '100vh', flexDirection: 'column' }}>
            <Link to="/" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={logo} alt="Logo" style={{ height: '50px' }} />
                <span style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--font-display)', color: 'white' }}>Nodeshare</span>
            </Link>

            <div className="glass-panel" style={{ padding: '60px', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }} className="text-gradient">Welcome Back</h2>

                <form onSubmit={handleSignIn}>
                    <div style={{ marginBottom: '20px' }}>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '30px', position: 'relative' }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <img
                            src={eye}
                            alt="Toggle Password"
                            style={{
                                position: 'absolute',
                                right: '15px',
                                top: '50%',
                                transform: 'translateY(-70%)', // Adjusted for input padding
                                cursor: 'pointer',
                                height: '20px',
                                opacity: 0.7
                            }}
                            onClick={() => setShowPassword(!showPassword)}
                        />
                    </div>

                    <button type="submit" style={{ width: '100%' }}>Sign In</button>

                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <button type="button" onClick={handleDebug} style={{ background: 'transparent', fontSize: '0.8rem', opacity: 0.5, marginTop: '10px' }}>Debug</button>
                    </div>
                </form>

                <p style={{ textAlign: 'center', marginTop: '30px', color: 'var(--text-muted)' }}>
                    Don't have an account? <Link to="/register" style={{ fontWeight: 'bold' }}>Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

import React, { useState } from 'react';
import { useMutation } from "convex/react";
import { api } from "../api";
import { Link, useNavigate } from 'react-router-dom';
import logo from './img/logo.png';
import eye from './img/eye.png';

export default function Register() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const createUser = useMutation(api.createUser);
    const navigate = useNavigate();

    const handleRegister = async (event) => {
        event.preventDefault();

        if (password !== confirmPassword) {
            console.error("Passwords do not match");
            alert("Passwords do not match");
            return;
        }

        try {
            const result = await createUser({
                username,
                first_name: firstName,
                last_name: lastName,
                email,
                password
            });
            console.log("User created:", result);
            navigate("/login");
        } catch (error) {
            console.error("Registration failed:", error);
            alert("Registration failed: " + error.message);
        }
    }

    return (
        <div className="flex-center" style={{ minHeight: '100vh', flexDirection: 'column', padding: '40px 20px' }}>
            <Link to="/" style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={logo} alt="Logo" style={{ height: '50px' }} />
                <span style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--font-display)', color: 'white' }}>Nodeshare</span>
            </Link>

            <div className="glass-panel" style={{ padding: '60px', width: '100%', maxWidth: '500px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px' }} className="text-gradient">Create Account</h2>

                <form onSubmit={handleRegister}>
                    <div className="grid-cols-2" style={{ gap: '20px', marginBottom: '0' }}>
                        <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                        <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                    </div>

                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />

                    <div style={{ position: 'relative' }}>
                        <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        <img src={eye} alt="Toggle" style={{ position: 'absolute', right: '15px', top: '22px', transform: 'translateY(-50%)', cursor: 'pointer', height: '20px', opacity: 0.7 }} onClick={() => setShowPassword(!showPassword)} />
                    </div>

                    <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

                    <button type="submit" style={{ width: '100%', marginTop: '10px' }}>Register</button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '30px', color: 'var(--text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ fontWeight: 'bold' }}>Login</Link>
                </p>
            </div>
        </div>
    );
};


'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import s from './LoginPage.module.css';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Simulate a slight delay
        setTimeout(() => {
            const result = login(email, password);
            if (!result.success) {
                setError(result.error);
            }
            setLoading(false);
        }, 600);
    };

    return (
        <div className={s.container}>
            <form className={s.card} onSubmit={handleSubmit}>
                <div className={s.logo}>
                    <svg viewBox="0 0 32 32" fill="none">
                        <path d="M8 6h16a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" fill="rgba(255,255,255,.25)" />
                        <path d="M12 14h8M12 18h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="22" cy="22" r="5" fill="#fff" />
                        <path d="M20 22l1.5 1.5 3-3" stroke="#007AFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                <h1 className={s.title}>UQMS</h1>
                <p className={s.subtitle}>Small Craft Code Certification System</p>

                {error && <div className={s.error}>{error}</div>}

                <div className={s.field}>
                    <label className={s.label}>Email Address</label>
                    <input
                        className={s.input}
                        type="email"
                        placeholder="you@uqms.gov"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <div className={s.field}>
                    <label className={s.label}>Password</label>
                    <input
                        className={s.input}
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                    />
                </div>

                <button className={s.submit} type="submit" disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign In'}
                </button>

                <p className={s.hint}>
                    Demo: <strong>john@uqms.gov</strong> / any password
                </p>
            </form>
        </div>
    );
}

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import s from './LoginPage.module.css';

export default function LoginPage() {
    const { login, loading: authLoading } = useAuth();
    const [loginField, setLoginField] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(loginField, password);
        if (!result.success) {
            setError(result.error || 'Invalid credentials');
        }
        setLoading(false);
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

                <h1 className={s.title}>Shipping</h1>
                <p className={s.subtitle}>Shipping Management System</p>

                {error && <div className={s.error}>{error}</div>}

                <div className={s.field}>
                    <label className={s.label}>Username or Email</label>
                    <input
                        className={s.input}
                        type="text"
                        placeholder="Enter username or email"
                        value={loginField}
                        onChange={(e) => setLoginField(e.target.value)}
                        required
                        autoComplete="username"
                        id="login-field"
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
                        id="password-field"
                    />
                </div>

                <button className={s.submit} type="submit" disabled={loading || authLoading} id="login-button">
                    {loading ? 'Signing in…' : 'Sign In'}
                </button>
            </form>
        </div>
    );
}

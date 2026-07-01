'use client';

import { useState } from 'react';

type LoginResponse = {
    success: boolean;
    message?: string;
    data?: {
        token: string;
        tokenType: string;
        expiresAt: string;
        userId: number;
        fullName: string;
        email: string;
        roles: string[];
    };
};

export default function HomePage() {
    const [email, setEmail] = useState('an.nguyen@smartclinic.local');
    const [password, setPassword] = useState('123456');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [token, setToken] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        setToken('');

        try {
            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const payload = (await response.json()) as LoginResponse;

            if (!response.ok || !payload.success || !payload.data) {
                throw new Error(payload.message || 'Đăng nhập thất bại');
            }

            setMessage(`Xin chào ${payload.data.fullName}`);
            setToken(payload.data.token);
            window.localStorage.setItem('smart-clinic-token', payload.data.token);
        } catch (error_) {
            const errorMessage = error_ instanceof Error ? error_.message : 'Có lỗi xảy ra';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <div className="login-glow login-glow-left" />
            <div className="login-glow login-glow-right" />

            <section className="login-card">
                <div className="login-copy">
                    <p className="eyebrow">Smart Clinic AI Platform</p>
                    <h1>Đăng nhập hệ thống</h1>
                    <p className="lead">
                        Truy cập nhanh vào dashboard phòng khám bằng tài khoản mẫu hoặc tài khoản thật từ backend.
                    </p>

                    <div className="info-box">
                        <span className="info-label">Tài khoản mẫu</span>
                        <strong>an.nguyen@smartclinic.local</strong>
                        <span className="info-subtitle">Mật khẩu: 123456</span>
                    </div>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="field">
                        <span>Email</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="you@company.com"
                            autoComplete="email"
                            required
                        />
                    </label>

                    <label className="field">
                        <span>Mật khẩu</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            required
                        />
                    </label>

                    {error ? <div className="status-message status-error">{error}</div> : null}
                    {message ? <div className="status-message status-success">{message}</div> : null}

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                    </button>

                    {token ? (
                        <div className="token-box">
                            <span>Token đã lưu vào localStorage</span>
                            <code>{token.slice(0, 32)}...</code>
                        </div>
                    ) : null}
                </form>
            </section>
        </main>
    );
}

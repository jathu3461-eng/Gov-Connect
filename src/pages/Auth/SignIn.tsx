import { ArrowLeft, Landmark, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function SignIn() {
    const navigate = useNavigate();

    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        // Set mock authentication flag to true
        localStorage.setItem('gov_auth', 'true');
        // Navigate home or profile
        navigate('/profile');
    };

    return (
        <div className="auth-page">
            <header className="page-header text-navy">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
            </header>

            <main className="auth-content">
                <div className="auth-header-wrapper">
                    <Landmark size={40} className="text-gold mb-3" />
                    <h2 className="title-large text-navy">Welcome Back</h2>
                    <p className="subtitle">Sign in to continue to GovConnect SL</p>
                </div>

                <form className="auth-form" onSubmit={handleSignIn}>
                    <div className="form-group">
                        <label>Email or NIC Number</label>
                        <div className="auth-input-wrapper">
                            <Mail size={20} className="auth-icon" />
                            <input type="text" className="auth-input" placeholder="Enter your email or NIC" required />
                        </div>
                    </div>

                    <div className="form-group mb-2">
                        <label>Password</label>
                        <div className="auth-input-wrapper">
                            <Lock size={20} className="auth-icon" />
                            <input type="password" className="auth-input" placeholder="Enter your password" required />
                        </div>
                    </div>

                    <div className="forgot-password">
                        <button type="button" className="text-link">Forgot Password?</button>
                    </div>

                    <button type="submit" className="btn btn-primary w-100 mb-4">
                        Sign In
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Don't have an account? <button className="text-link strong" onClick={() => navigate('/sign-up')}>Create Account</button></p>
                </div>
            </main>
        </div>
    );
}

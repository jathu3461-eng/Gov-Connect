import { ArrowLeft, Landmark, Mail, Lock, User, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Auth.css';

export default function SignUp() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    const handleSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            // Set mock authentication flag to true
            localStorage.setItem('gov_auth', 'true');
            // Navigate to profile
            navigate('/profile');
        }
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
                    <h2 className="title-large text-navy">Create Account</h2>
                    <p className="subtitle">Join GovConnect SL to report and track issues</p>
                </div>

                {step === 1 ? (
                    <form className="auth-form" onSubmit={handleSignUp}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <div className="auth-input-wrapper">
                                <User size={20} className="auth-icon" />
                                <input type="text" className="auth-input" placeholder="Your legal name" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>NIC Number</label>
                            <div className="auth-input-wrapper">
                                <CheckCircle2 size={20} className="auth-icon" />
                                <input type="text" className="auth-input" placeholder="National Identity Card number" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="auth-input-wrapper">
                                <Mail size={20} className="auth-icon" />
                                <input type="email" className="auth-input" placeholder="Your email address" required />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mb-4 mt-2">
                            Continue
                        </button>
                    </form>
                ) : (
                    <form className="auth-form" onSubmit={handleSignUp}>
                        <div className="form-group">
                            <label>Create Password</label>
                            <div className="auth-input-wrapper">
                                <Lock size={20} className="auth-icon" />
                                <input type="password" className="auth-input" placeholder="At least 8 characters" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>
                            <div className="auth-input-wrapper">
                                <Lock size={20} className="auth-icon" />
                                <input type="password" className="auth-input" placeholder="Repeat your password" required />
                            </div>
                        </div>

                        <div className="terms-checkbox">
                            <input type="checkbox" id="terms" required />
                            <label htmlFor="terms">I agree to the Terms of Service and Privacy Policy</label>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mb-4 mt-2">
                            Create Account
                        </button>
                    </form>
                )}

                <div className="auth-footer">
                    <p>Already have an account? <button className="text-link strong" onClick={() => navigate('/sign-in')}>Sign In</button></p>
                </div>
            </main>
        </div>
    );
}

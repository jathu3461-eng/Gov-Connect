import { ArrowLeft, Lock, Key, Smartphone, Eye, EyeOff, ChevronRight, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../Profile/Profile.css';

export default function Security() {
    const navigate = useNavigate();
    const [twoFAEnabled, setTwoFAEnabled] = useState(false);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Security</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="sub-content">
                {/* Change Password */}
                <h3 className="section-label">Change Password</h3>
                <div className="info-card mb-4">
                    <div className="settings-field">
                        <label className="settings-label">Current Password</label>
                        <div className="password-wrapper">
                            <Lock size={18} className="pass-icon" />
                            <input
                                type={showCurrentPassword ? 'text' : 'password'}
                                className="settings-input padding-icon"
                                placeholder="Enter current password"
                            />
                            <button className="eye-btn" onClick={() => setShowCurrentPassword(!showCurrentPassword)} type="button">
                                {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <div className="settings-divider"></div>
                    <div className="settings-field">
                        <label className="settings-label">New Password</label>
                        <div className="password-wrapper">
                            <Key size={18} className="pass-icon" />
                            <input
                                type={showNewPassword ? 'text' : 'password'}
                                className="settings-input padding-icon"
                                placeholder="Enter new password"
                            />
                            <button className="eye-btn" onClick={() => setShowNewPassword(!showNewPassword)} type="button">
                                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>
                    <div className="settings-divider"></div>
                    <div className="settings-field">
                        <label className="settings-label">Confirm New Password</label>
                        <div className="password-wrapper">
                            <Key size={18} className="pass-icon" />
                            <input
                                type="password"
                                className="settings-input padding-icon"
                                placeholder="Confirm new password"
                            />
                        </div>
                    </div>
                    <div style={{ padding: '12px 16px' }}>
                        <button className="btn btn-primary w-100">Update Password</button>
                    </div>
                </div>

                {/* 2FA */}
                <h3 className="section-label">Two-Factor Authentication</h3>
                <div className="info-card mb-4">
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <div className="toggle-icon bg-blue-light">
                                <Smartphone size={20} className="text-blue" />
                            </div>
                            <div>
                                <h5>Enable 2FA</h5>
                                <p>Secure your account with OTP verification</p>
                            </div>
                        </div>
                        <button
                            className={`toggle-switch ${twoFAEnabled ? 'active' : ''}`}
                            onClick={() => setTwoFAEnabled(!twoFAEnabled)}
                            type="button"
                            aria-label="Toggle 2FA"
                        >
                            <span className="toggle-thumb"></span>
                        </button>
                    </div>
                </div>

                {/* Other Security Options */}
                <h3 className="section-label">Session & Device</h3>
                <div className="menu-card mb-4">
                    <div className="menu-item">
                        <div className="menu-icon bg-light"><Shield size={20} className="text-navy" /></div>
                        <div className="menu-text">
                            <h5>Active Sessions</h5>
                            <p>Manage logged-in devices</p>
                        </div>
                        <ChevronRight size={20} className="text-muted" />
                    </div>
                </div>
            </main>
        </div>
    );
}

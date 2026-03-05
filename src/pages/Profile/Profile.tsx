import { ArrowLeft, User, Edit3, Lock, Shield, Bell, Globe, HelpCircle, Phone, FileText, Landmark, LogOut, ChevronRight, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Profile.css';

import { AuthController } from '../../controllers/AuthController';
import { ReportController } from '../../controllers/ReportController';
import { UserController } from '../../controllers/UserController';

export default function Profile() {
    const navigate = useNavigate();
    const user = UserController.getProfile();

    // Use AuthController for authentication state
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(AuthController.isAuthenticated());

    const handleSignOut = () => {
        if (AuthController.signOut()) {
            setIsAuthenticated(false);
        }
    };

    // Calculate Dynamic Stats using ReportController
    const stats = ReportController.calculateStats();

    const totalCount = stats.total;
    const resolvedCount = stats.resolved;
    const activeCount = stats.active;

    if (!isAuthenticated) {
        return (
            <div className="auth-prompt-page">
                <header className="page-header bg-navy text-white">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={24} />
                    </button>
                    <div className="page-title">
                        <span>GovConnect SL Complaints</span>
                    </div>
                    <div style={{ width: 24 }}></div>
                </header>

                <main className="auth-prompt-content">
                    <div className="auth-icon-wrapper">
                        <Landmark size={48} className="text-gold" />
                    </div>
                    <h2>Welcome to GovConnect SL</h2>
                    <p className="subtitle">Your voice shapes governance. Please sign in or create an account to manage your profile and track all your reports securely.</p>

                    <div className="auth-actions">
                        <button className="btn btn-primary" onClick={() => navigate('/sign-in')}>
                            Sign In
                        </button>
                        <button className="btn btn-outline" onClick={() => navigate('/sign-up')}>
                            Create Account
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="profile-header-section">
                <header className="profile-top-nav">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={24} />
                    </button>
                    <div className="page-title">
                        <span>GovConnect SL Complaints</span>
                    </div>
                    <div style={{ width: 24 }}></div>
                </header>

                <div className="profile-user-info">
                    <div className="avatar">
                        <span>{user.name[0]}</span>
                    </div>
                    <h2>{user.name.toLowerCase()}</h2>
                    <p className="email">{user.email}</p>
                    <div className="location">
                        <MapPin size={14} />
                        <span>{user.location}</span>
                    </div>

                    <div className="profile-stats">
                        <div className="p-stat" onClick={() => navigate('/my-reports')}>
                            <span className="p-stat-val">{totalCount}</span>
                            <span className="p-stat-label">Filed</span>
                        </div>
                        <div className="p-stat-divider"></div>
                        <div className="p-stat" onClick={() => navigate('/my-reports')}>
                            <span className="p-stat-val">{activeCount}</span>
                            <span className="p-stat-label">Active</span>
                        </div>
                        <div className="p-stat-divider"></div>
                        <div className="p-stat" onClick={() => navigate('/my-reports')}>
                            <span className="p-stat-val">{resolvedCount}</span>
                            <span className="p-stat-label">Resolved</span>
                        </div>
                    </div>
                </div>
            </div>

            <main className="profile-menu">
                <div className="menu-group">
                    <h4 className="group-title">ACCOUNT</h4>
                    <div className="menu-card">
                        <div className="menu-item" onClick={() => navigate('/profile/personal-info')}>
                            <div className="menu-icon bg-light"><User size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Personal Information</h5>
                                <p>NIC: 200377800009</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item" onClick={() => navigate('/profile/edit')}>
                            <div className="menu-icon bg-light"><Edit3 size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Edit Profile</h5>
                                <p>Update your personal details</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item" onClick={() => navigate('/profile/security')}>
                            <div className="menu-icon bg-light"><Lock size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Security</h5>
                                <p>Password, 2FA settings</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                    </div>
                </div>

                <div className="menu-group">
                    <h4 className="group-title">PREFERENCES</h4>
                    <div className="menu-card">
                        <div className="menu-item" onClick={() => navigate('/profile/privacy')}>
                            <div className="menu-icon bg-light"><Shield size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Privacy</h5>
                                <p>Data and anonymity preferences</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item" onClick={() => navigate('/notifications')}>
                            <div className="menu-icon bg-light"><Bell size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Notifications</h5>
                                <p>Push notifications, email alerts</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item" onClick={() => navigate('/profile/language')}>
                            <div className="menu-icon bg-light"><Globe size={20} className="text-navy" /></div>
                            <div className="menu-text">
                                <h5>Language</h5>
                                <p>English</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                    </div>
                </div>

                <div className="menu-group">
                    <h4 className="group-title">SUPPORT</h4>
                    <div className="menu-card">
                        <div className="menu-item" onClick={() => navigate('/help')}>
                            <div className="menu-icon bg-orange-light"><HelpCircle size={20} className="text-orange" /></div>
                            <div className="menu-text">
                                <h5>Help & FAQ</h5>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item" onClick={() => navigate('/help')}>
                            <div className="menu-icon bg-orange-light"><Phone size={20} className="text-orange" /></div>
                            <div className="menu-text">
                                <h5>Emergency Contacts</h5>
                                <p>Hotlines and emergency numbers</p>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item">
                            <div className="menu-icon bg-orange-light"><FileText size={20} className="text-orange" /></div>
                            <div className="menu-text">
                                <h5>Terms & Conditions</h5>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                        <div className="menu-divider"></div>
                        <div className="menu-item">
                            <div className="menu-icon bg-orange-light"><Landmark size={20} className="text-orange" /></div>
                            <div className="menu-text">
                                <h5>About GovConnect SL</h5>
                            </div>
                            <ChevronRight size={20} className="text-muted" />
                        </div>
                    </div>
                </div>

                <div className="menu-card logout-card" onClick={handleSignOut}>
                    <div className="menu-item">
                        <div className="menu-icon bg-red-light"><LogOut size={20} className="text-red" /></div>
                        <div className="menu-text">
                            <h5 className="text-red">Sign Out</h5>
                        </div>
                        <ChevronRight size={20} className="text-muted" />
                    </div>
                </div>

                <div className="app-version">
                    GovConnect SL v1.0.0
                </div>
            </main>
        </div>
    );
}

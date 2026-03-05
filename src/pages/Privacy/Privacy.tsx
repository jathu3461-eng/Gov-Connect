import { ArrowLeft, Shield, Eye, Bell, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../Profile/Profile.css';

export default function Privacy() {
    const navigate = useNavigate();
    const [anonReports, setAnonReports] = useState(true);
    const [activityVisible, setActivityVisible] = useState(false);
    const [dataSharing, setDataSharing] = useState(true);
    const [emailNotifs, setEmailNotifs] = useState(true);

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Privacy</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="sub-content">
                <div className="readonly-notice">
                    <Shield size={16} className="text-navy" />
                    <span>Your privacy is important to us. All reports are end-to-end encrypted and handled as per the Data Protection Act.</span>
                </div>

                {/* Anonymity */}
                <h3 className="section-label">Anonymity</h3>
                <div className="info-card mb-4">
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <div className="toggle-icon bg-light">
                                <Eye size={20} className="text-navy" />
                            </div>
                            <div>
                                <h5>Anonymous Reports</h5>
                                <p>Hide your identity when filing complaints</p>
                            </div>
                        </div>
                        <button
                            className={`toggle-switch ${anonReports ? 'active' : ''}`}
                            onClick={() => setAnonReports(!anonReports)}
                            type="button"
                            aria-label="Toggle anonymous reports"
                        >
                            <span className="toggle-thumb"></span>
                        </button>
                    </div>
                    <div className="settings-divider"></div>
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <div className="toggle-icon bg-light">
                                <Shield size={20} className="text-navy" />
                            </div>
                            <div>
                                <h5>Activity Visibility</h5>
                                <p>Allow officers to see your activity</p>
                            </div>
                        </div>
                        <button
                            className={`toggle-switch ${activityVisible ? 'active' : ''}`}
                            onClick={() => setActivityVisible(!activityVisible)}
                            type="button"
                            aria-label="Toggle activity visibility"
                        >
                            <span className="toggle-thumb"></span>
                        </button>
                    </div>
                </div>

                {/* Data Preferences */}
                <h3 className="section-label">Data Preferences</h3>
                <div className="info-card mb-4">
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <div className="toggle-icon bg-light">
                                <Database size={20} className="text-navy" />
                            </div>
                            <div>
                                <h5>Data Sharing</h5>
                                <p>Share anonymized data for research</p>
                            </div>
                        </div>
                        <button
                            className={`toggle-switch ${dataSharing ? 'active' : ''}`}
                            onClick={() => setDataSharing(!dataSharing)}
                            type="button"
                            aria-label="Toggle data sharing"
                        >
                            <span className="toggle-thumb"></span>
                        </button>
                    </div>
                    <div className="settings-divider"></div>
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <div className="toggle-icon bg-light">
                                <Bell size={20} className="text-navy" />
                            </div>
                            <div>
                                <h5>Email Communications</h5>
                                <p>Receive updates about your complaints</p>
                            </div>
                        </div>
                        <button
                            className={`toggle-switch ${emailNotifs ? 'active' : ''}`}
                            onClick={() => setEmailNotifs(!emailNotifs)}
                            type="button"
                            aria-label="Toggle email communications"
                        >
                            <span className="toggle-thumb"></span>
                        </button>
                    </div>
                </div>

                <div className="security-badge mb-4">
                    <Shield size={20} className="text-green-dark" />
                    <p>Your personal data is protected under the Sri Lanka Data Protection Act 2022. We never sell or share your data with third parties.</p>
                </div>
            </main>
        </div>
    );
}

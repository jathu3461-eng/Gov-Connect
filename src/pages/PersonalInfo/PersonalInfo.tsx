import { ArrowLeft, User, Mail, CreditCard, Phone, MapPin, Calendar, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../Profile/Profile.css';

import { UserController } from '../../controllers/UserController';

export default function PersonalInfo() {
    const navigate = useNavigate();
    const user = UserController.getProfile();

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Personal Information</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="sub-content">
                {/* Read-Only Notice */}
                <div className="readonly-notice">
                    <Shield size={16} className="text-navy" />
                    <span>This information is verified and cannot be changed. Contact support if you need assistance.</span>
                </div>

                {/* Info Fields */}
                <div className="info-card">
                    <InfoRow
                        icon={<User size={18} className="text-navy" />}
                        label="Full Name"
                        value={user.name}
                    />
                    <InfoRow
                        icon={<Mail size={18} className="text-navy" />}
                        label="Email Address"
                        value={user.email}
                    />
                    <InfoRow
                        icon={<CreditCard size={18} className="text-navy" />}
                        label="NIC Number"
                        value={user.nic}
                    />
                    <InfoRow
                        icon={<Phone size={18} className="text-navy" />}
                        label="Phone Number"
                        value={user.phone}
                    />
                    <InfoRow
                        icon={<MapPin size={18} className="text-navy" />}
                        label="Province"
                        value={user.location.split(', ')[1]}
                    />
                    <InfoRow
                        icon={<MapPin size={18} className="text-navy" />}
                        label="District"
                        value={user.location.split(', ')[0]}
                        isLast
                    />
                </div>

                <div className="info-card mt-4">
                    <InfoRow
                        icon={<Calendar size={18} className="text-navy" />}
                        label="Account Created"
                        value={user.createdDate}
                    />
                    <InfoRow
                        icon={<Shield size={18} className="text-navy" />}
                        label="Account Status"
                        value={user.accountStatus}
                        valueClass="text-verified"
                        isLast
                    />
                </div>

                <p className="info-footnote">
                    To update your contact details like phone number or district, go to <strong>Edit Profile</strong>.
                    To report an issue with your personal information, contact our support team.
                </p>
            </main>
        </div>
    );
}

interface InfoRowProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    isLast?: boolean;
    valueClass?: string;
}

function InfoRow({ icon, label, value, isLast = false, valueClass = '' }: InfoRowProps) {
    return (
        <>
            <div className="info-row">
                <div className="info-row-icon">{icon}</div>
                <div className="info-row-content">
                    <span className="info-label">{label}</span>
                    <span className={`info-value ${valueClass}`}>{value}</span>
                </div>
            </div>
            {!isLast && <div className="info-divider"></div>}
        </>
    );
}

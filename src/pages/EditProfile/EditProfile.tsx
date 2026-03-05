import { ArrowLeft, Mail, CreditCard, Phone, MapPin, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../Profile/Profile.css';

export default function EditProfile() {
    const navigate = useNavigate();

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Edit Profile</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="sub-content">
                <form className="edit-form">
                    <div className="form-group">
                        <label>Email</label>
                        <div className="input-wrapper disabled-input">
                            <Mail size={20} className="input-icon" />
                            <input type="email" className="form-input padding-left" value="it24100076@my.sliit.lk" disabled />
                        </div>
                        <span className="helper-text">Email cannot be changed</span>
                    </div>

                    <div className="form-group">
                        <label>NIC</label>
                        <div className="input-wrapper disabled-input">
                            <CreditCard size={20} className="input-icon" />
                            <input type="text" className="form-input padding-left" value="200377800009" disabled />
                        </div>
                        <span className="helper-text">NIC cannot be changed</span>
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <div className="input-wrapper">
                            <Phone size={20} className="input-icon" />
                            <input type="tel" className="form-input padding-left" defaultValue="0750408624" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Province</label>
                        <div className="input-wrapper">
                            <MapPin size={20} className="input-icon" />
                            <input type="text" className="form-input padding-left" defaultValue="Northern" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>District</label>
                        <div className="input-wrapper">
                            <MapPin size={20} className="input-icon" />
                            <input type="text" className="form-input padding-left" defaultValue="Jaffna" />
                        </div>
                    </div>
                </form>

                <div className="bottom-fixed-btn">
                    <button className="btn btn-primary w-100" onClick={() => navigate(-1)}>
                        <div className="flex-center gap-2">
                            <Edit3 size={18} />
                            <span>Save Changes</span>
                        </div>
                    </button>
                </div>
            </main>
        </div>
    );
}

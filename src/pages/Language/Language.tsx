import { ArrowLeft, Globe, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../Profile/Profile.css';

interface Language {
    code: string;
    name: string;
    native: string;
    flag: string;
}

const LANGUAGES: Language[] = [
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'si', name: 'Sinhala', native: 'සිංහල', flag: '🇱🇰' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇱🇰' },
];

export default function Language() {
    const navigate = useNavigate();
    const [selected, setSelected] = useState('en');

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Language</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="sub-content">
                <div className="lang-intro">
                    <Globe size={40} className="text-navy" />
                    <h3>Select Your Language</h3>
                    <p>GovConnect SL is available in 3 languages</p>
                </div>

                <div className="info-card mb-4">
                    {LANGUAGES.map((lang, idx) => (
                        <div key={lang.code}>
                            <div
                                className={`lang-row ${selected === lang.code ? 'lang-row-active' : ''}`}
                                onClick={() => setSelected(lang.code)}
                            >
                                <span className="lang-flag">{lang.flag}</span>
                                <div className="lang-text">
                                    <h5>{lang.name}</h5>
                                    <p>{lang.native}</p>
                                </div>
                                {selected === lang.code && (
                                    <div className="lang-check">
                                        <Check size={16} />
                                    </div>
                                )}
                            </div>
                            {idx < LANGUAGES.length - 1 && <div className="settings-divider"></div>}
                        </div>
                    ))}
                </div>

                <button className="btn btn-primary w-100" onClick={() => navigate(-1)}>
                    Save Language
                </button>

                <p className="info-footnote" style={{ marginTop: 16 }}>
                    The app will restart to apply the language change.
                </p>
            </main>
        </div>
    );
}

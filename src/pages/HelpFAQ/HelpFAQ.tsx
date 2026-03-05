import { ArrowLeft, Phone, ChevronDown, Mail, Globe, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../Profile/Profile.css';
import { FAQ_ITEMS } from '../../data/constants';

/**
 * HelpFAQ Page
 * Displays emergency contacts, frequently asked questions, and support information.
 */
export default function HelpFAQ() {
    const navigate = useNavigate();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="help-page">
            <header className="page-header bg-navy text-white">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title">
                    <span>Help & FAQ</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <main className="help-content content-padding">
                {/* Emergency Contacts Banner */}
                <div className="emergency-banner">
                    <div className="emergency-banner-header">
                        <Phone size={20} className="text-red" />
                        <h4 className="text-red">Emergency Contacts</h4>
                    </div>
                    <p className="alert-text">Tap to call directly</p>

                    <div className="emergency-list mt-3">
                        {[
                            { name: 'Police Emergency', sub: 'Sri Lanka Police', number: '119' },
                            { name: 'Ambulance / Fire', sub: 'Emergency Services', number: '110' },
                            { name: 'Disaster Management', sub: 'DMC Hotline', number: '117' },
                            { name: 'Anti-Corruption', sub: 'Bribery Commission', number: '1954' },
                            { name: 'Child Protection', sub: 'NCPA Hotline', number: '1929' },
                            { name: "Women's Helpline", sub: 'Gender-Based Violence', number: '1938' },
                        ].map((contact) => (
                            <a key={contact.number} href={`tel:${contact.number}`} className="emergency-item">
                                <div className="emergency-icon bg-red-muted text-red">
                                    <Phone size={16} />
                                </div>
                                <div className="emergency-details">
                                    <h5>{contact.name}</h5>
                                    <span>{contact.sub}</span>
                                </div>
                                <div className="emergency-number bg-red text-white">{contact.number}</div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* FAQs Accordion */}
                <section className="faq-section mt-4">
                    <h3 className="section-title">FREQUENTLY ASKED QUESTIONS</h3>
                    <div className="faq-list">
                        {FAQ_ITEMS.map((item, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openIndex === index ? 'active' : ''}`}
                                onClick={() => toggleAccordion(index)}
                            >
                                <div className="faq-question">
                                    <div className="question-text">
                                        <HelpCircle size={18} className="text-muted" />
                                        <span>{item.question}</span>
                                    </div>
                                    <ChevronDown size={18} className="arrow-icon" />
                                </div>
                                <div className="faq-answer">
                                    {openIndex === index && (
                                        <p>{item.answer}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Support */}
                <h3 className="section-label mt-4">Contact Support</h3>
                <div className="menu-card mb-4">
                    <a href="mailto:support@govconnect.lk" className="menu-item">
                        <div className="menu-icon bg-blue-light"><Mail size={20} className="text-blue" /></div>
                        <div className="menu-text">
                            <h5>Email Support</h5>
                            <p>support@govconnect.lk</p>
                        </div>
                    </a>
                    <div className="menu-divider"></div>
                    <a href="tel:1500" className="menu-item">
                        <div className="menu-icon bg-green-light"><Phone size={20} className="text-green" /></div>
                        <div className="menu-text">
                            <h5>Helpline</h5>
                            <p>1500 (Toll Free)</p>
                        </div>
                    </a>
                    <div className="menu-divider"></div>
                    <a href="https://www.govconnect.lk" target="_blank" rel="noreferrer" className="menu-item">
                        <div className="menu-icon bg-yellow-light"><Globe size={20} className="text-yellow" /></div>
                        <div className="menu-text">
                            <h5>Website</h5>
                            <p>www.govconnect.lk</p>
                        </div>
                    </a>
                    <div className="menu-divider"></div>
                    <div className="menu-item menu-item-static">
                        <div className="menu-icon bg-purple-light"><MessageSquare size={20} className="text-purple" /></div>
                        <div className="menu-text">
                            <h5>Live Chat</h5>
                            <p>Available 8AM - 8PM</p>
                        </div>
                    </div>
                </div>

                <div className="security-badge mb-4">
                    <ShieldCheck size={20} className="text-green-dark" />
                    <p>All communications with GovConnect SL are encrypted and secure. Your data is protected under the Data Protection Act.</p>
                </div>
            </main>
        </div>
    );
}

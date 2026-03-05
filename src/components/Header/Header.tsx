import { Bell, Landmark } from 'lucide-react';
import './Header.css';

export default function Header() {
    return (
        <header className="main-header">
            <div className="header-top">
                <div className="header-brand">
                    <Landmark size={20} className="text-gold" />
                    <span className="brand-name">GovConnect SL</span>
                </div>
                <button className="bell-btn">
                    <Bell size={20} color="#e2e8f0" />
                    <span className="notification-dot"></span>
                </button>
            </div>

            <div className="header-greeting">
                <h1>Welcome, jathusagini</h1>
                <p>Your voice shapes governance</p>
            </div>
        </header>
    );
}

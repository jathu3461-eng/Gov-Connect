import { Home, Edit3, ClipboardList, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './BottomNav.css';

export default function BottomNav() {
    return (
        <nav className="bottom-nav">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Home size={24} />
                <span>Home</span>
            </NavLink>
            <NavLink to="/new-report" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Edit3 size={24} />
                <span>New Report</span>
            </NavLink>
            <NavLink to="/my-reports" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <ClipboardList size={24} />
                <span>My Reports</span>
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <User size={24} />
                <span>Profile</span>
            </NavLink>
        </nav>
    );
}

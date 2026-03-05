import { ArrowLeft, CheckCircle2, Trash2, RefreshCw, Shield, MessageSquare, ArrowUpRight, Info, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../Profile/Profile.css';

export default function Notifications() {
    const navigate = useNavigate();

    return (
        <div className="sub-page">
            <header className="page-header bg-white text-navy box-shadow-sm sticky-top">
                <button className="back-btn text-navy" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title text-navy">
                    <span>Notifications</span>
                </div>
                <div style={{ width: 24 }}></div>
            </header>

            <div className="notifications-list-header">
                <span className="text-muted fw-500">2 unread</span>
                <div className="list-actions">
                    <button className="action-btn text-dark">
                        <CheckCircle2 size={16} />
                        <span>Mark all read</span>
                    </button>
                    <button className="action-btn text-red">
                        <Trash2 size={16} />
                        <span>Clear</span>
                    </button>
                </div>
            </div>

            <main className="notifications-content">
                {/* Item 1 */}
                <div className="notification-item unread">
                    <div className="notif-dot"></div>
                    <div className="notif-icon bg-blue-light text-blue"><RefreshCw size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>Status Updated</h4>
                            <span className="notif-time">29m ago</span>
                        </div>
                        <p>Your complaint GC-2026-001245 has moved to "Under Review" stage.</p>
                        <span className="notif-id-pill">GC-2026-001245</span>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="notification-item unread">
                    <div className="notif-dot"></div>
                    <div className="notif-icon bg-green-light text-green"><Shield size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>Officer Assigned</h4>
                            <span className="notif-time">2h ago</span>
                        </div>
                        <p>Officer Kumara Bandara has been assigned to your complaint GC-2026-001245.</p>
                        <span className="notif-id-pill">GC-2026-001245</span>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="notification-item">
                    <div className="notif-icon bg-purple-light text-purple"><MessageSquare size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>Authority Response</h4>
                            <span className="notif-time">8h ago</span>
                        </div>
                        <p>The Ministry of Transport has responded to your complaint GC-2026-000987.</p>
                        <span className="notif-id-pill">GC-2026-000987</span>
                    </div>
                </div>

                {/* Item 4 */}
                <div className="notification-item">
                    <div className="notif-icon bg-red-light text-red"><ArrowUpRight size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>Complaint Escalated</h4>
                            <span className="notif-time">1d ago</span>
                        </div>
                        <p>Your complaint GC-2026-000654 has been escalated to Level 2 for faster resolution.</p>
                        <span className="notif-id-pill text-blue-muted">GC-2026-000654</span>
                    </div>
                </div>

                {/* Item 5 */}
                <div className="notification-item">
                    <div className="notif-icon bg-orange-light text-orange"><Info size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>System Maintenance</h4>
                            <span className="notif-time">2d ago</span>
                        </div>
                        <p>GovConnect SL will undergo scheduled maintenance on March 10, 2026 from 2:00 AM to 4:00 AM.</p>
                    </div>
                </div>

                {/* Item 6 */}
                <div className="notification-item">
                    <div className="notif-icon bg-yellow-light text-yellow"><Star size={18} /></div>
                    <div className="notif-body">
                        <div className="notif-top">
                            <h4>Feedback Requested</h4>
                            <span className="notif-time">3d ago</span>
                        </div>
                        <p>Your complaint GC-2026-000321 has been resolved. Please rate your experience.</p>
                        <span className="notif-id-pill text-blue-muted">GC-2026-000321</span>
                    </div>
                </div>

            </main>
        </div>
    );
}

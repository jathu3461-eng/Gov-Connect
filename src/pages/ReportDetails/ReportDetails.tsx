import { ArrowLeft, Copy, Share2, Users, Landmark, MapPin, Calendar, Clock, ArrowRight, ShieldAlert } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import './ReportDetails.css';

export default function ReportDetails() {
    const navigate = useNavigate();
    const { id } = useParams();

    // Use the ID from URL if available, otherwise fallback to the mock data's ID
    const reportId = id || 'GC-2026-001350';

    return (
        <div className="report-details-page">
            {/* Header */}
            <header className="page-header bg-navy text-white">
                <div className="header-left">
                    <button className="icon-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={24} />
                    </button>
                    <span className="header-title">{reportId}</span>
                </div>
                <div className="header-right">
                    <button className="icon-btn action-icon">
                        <Copy size={20} />
                    </button>
                    <button className="icon-btn action-icon">
                        <Share2 size={20} />
                    </button>
                </div>
            </header>

            <main className="details-content">
                {/* Main Info Card */}
                <div className="card details-card">
                    <div className="dc-header">
                        <span className="dc-id">{reportId}</span>
                        <div className="status-pill pill-purple">
                            <span className="dot"></span>
                            Submitted
                        </div>
                    </div>

                    <h2 className="dc-title">Illegal construction blocking public walkway</h2>

                    <div className="dc-tags">
                        <span className="tag-outline tag-orange">
                            <ArrowRight size={12} className="rotate-up" />
                            Medium
                        </span>
                    </div>

                    <div className="dc-info-list">
                        <div className="info-item">
                            <Users size={16} className="text-light" />
                            <span>Public / Civilian</span>
                        </div>
                        <div className="info-item">
                            <Landmark size={16} className="text-light" />
                            <span>Local Government Authority</span>
                        </div>
                        <div className="info-item">
                            <MapPin size={16} className="text-light" />
                            <span>Main Street, Jaffna</span>
                        </div>
                        <div className="info-item">
                            <Calendar size={16} className="text-light" />
                            <span>Filed on Feb 28, 2026</span>
                        </div>
                        <div className="info-item">
                            <Clock size={16} className="text-light" />
                            <span>Updated Feb 28, 2026</span>
                        </div>
                    </div>

                    <div className="dc-footer-timer">
                        <Clock size={14} />
                        <span>10 days remaining</span>
                    </div>
                </div>

                {/* Process Status */}
                <div className="card process-card">
                    <div className="pc-header">
                        <h3>Process Status</h3>
                        <span className="pc-percent">10%</span>
                    </div>

                    <div className="stepper">
                        <div className="step-track">
                            <div className="step-fill" style={{ width: '0%' }}></div>
                        </div>

                        <div className="step active">
                            <div className="step-icon-outer"><div className="step-icon-inner"></div></div>
                            <span>Submitted</span>
                        </div>
                        <div className="step">
                            <div className="step-dot"></div>
                            <span>Review</span>
                        </div>
                        <div className="step">
                            <div className="step-dot"></div>
                            <span>Assigned</span>
                        </div>
                        <div className="step">
                            <div className="step-dot"></div>
                            <span>Investigation</span>
                        </div>
                        <div className="step">
                            <div className="step-dot"></div>
                            <span>Action</span>
                        </div>
                        <div className="step">
                            <div className="step-dot"></div>
                            <span>Resolved</span>
                        </div>
                    </div>
                </div>

                {/* Pending Assignment Alert */}
                <div className="card alert-card border-left-orange">
                    <div className="alert-header">
                        <ShieldAlert size={20} className="text-orange" />
                        <h4>Pending Officer Assignment</h4>
                    </div>
                    <p className="alert-text">
                        Your complaint has been routed to Local Government Authority - Urban Development. An officer will be assigned shortly.
                    </p>
                </div>

                {/* Description */}
                <div className="card section-card">
                    <h3>Description</h3>
                    <p>A commercial establishment has illegally extended their building into the public walkway on Main Street, Jaffna. Pedestrians are forced to walk on the road, creating a dangerous situation.</p>
                </div>

                {/* Activity Timeline */}
                <div className="card section-card">
                    <div className="pc-header">
                        <h3>Activity Timeline</h3>
                        <span className="text-muted text-sm">2 entries</span>
                    </div>

                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-icon bg-navy-light text-navy">
                                <ShieldAlert size={12} />
                            </div>
                            <div className="timeline-content">
                                <h4>Auto-Routed to Local Government Authority</h4>
                                <span className="timeline-date">Feb 28, 2026, 02:31 PM</span>
                                <p>Construction-related complaint routed to Urban Development Division. Expected response within 4 business days.</p>
                                <div className="timeline-badge">
                                    <Landmark size={12} />
                                    <span>GovConnect SL System</span>
                                </div>
                            </div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <h4>Complaint Submitted</h4>
                                <span className="timeline-date">Feb 28, 2026, 02:30 PM</span>
                                <p>Your complaint has been successfully registered.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

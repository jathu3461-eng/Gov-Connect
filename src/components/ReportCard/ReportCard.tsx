import { Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ReportCard.css';

interface ReportCardProps {
    id: string;
    title: string;
    status: 'Under Review' | 'Investigation';
    urgency: 'Medium' | 'High';
    assignee: string;
    routedTo: string;
    progress: number;
    category: string;
    location: string;
    date: string;
    isAnon?: boolean;
}

export default function ReportCard({
    id,
    title,
    status,
    urgency,
    assignee,
    routedTo,
    progress,
    category,
    location,
    date,
    isAnon = false
}: ReportCardProps) {
    const navigate = useNavigate();
    const statusColor = status === 'Under Review' ? 'orange' : 'teal';
    const urgencyColor = urgency === 'High' ? 'red' : 'orange';

    return (
        <div className="report-card clickable" onClick={() => navigate(`/report/${id}`)}>
            {/* Header */}
            <div className="rc-header">
                <div className="rc-id-section">
                    <span className="rc-id">{id}</span>
                    {isAnon && <span className="rc-anon tag-gray">Anon</span>}
                </div>
                <div className={`status-pill pill-${statusColor}`}>
                    <span className="dot"></span>
                    {status}
                </div>
            </div>

            {/* Title */}
            <h4 className="rc-title">{title}</h4>

            {/* Tags */}
            <div className="rc-tags">
                <span className={`tag-outline tag-${urgencyColor}`}>
                    <ArrowRight size={12} className={urgency === 'High' ? 'rotate-up' : ''} />
                    {urgency}
                </span>
                <span className="tag-blue">{assignee}</span>
            </div>

            {/* Routed Text */}
            <div className="rc-routed">
                <ArrowRight size={14} />
                <span>Routed to {routedTo}</span>
            </div>

            {/* Progress Bar */}
            <div className="rc-progress-container">
                <div className="rc-progress-track">
                    <div
                        className={`rc-progress-fill fill-${statusColor}`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <span className={`rc-progress-text text-${statusColor}`}>{progress}%</span>
            </div>

            {/* Footer */}
            <div className="rc-footer">
                <div className="rc-footer-left">
                    <div className="rc-footer-item">
                        <Users size={14} />
                        <span>{category}</span>
                    </div>
                    <div className="rc-footer-item">
                        <MapPin size={14} />
                        <span>{location}</span>
                    </div>
                </div>
                <div className="rc-footer-item rc-date">
                    <Clock size={14} />
                    <span>{date}</span>
                </div>
            </div>
        </div>
    );
}

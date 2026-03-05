import { AlertTriangle, Search, TrendingUp, AlertCircle, Clock, CheckCircle2, Edit3, ClipboardList, Phone, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import './Home.css';

import { ReportController } from '../../controllers/ReportController';

export default function Home() {
    const navigate = useNavigate();

    // Calculate Dynamic Stats using Controller
    const stats = ReportController.calculateStats();

    const totalCount = stats.total;
    const resolvedCount = stats.resolved;
    const pendingCount = stats.pending;
    const activeCount = stats.active;
    const highPriorityCount = stats.highPriority;

    return (
        <div className="home-page">
            <Header />

            <main className="content-padding">
                {/* Red Alert Banner */}
                {highPriorityCount > 0 && (
                    <div className="alert-banner error-banner">
                        <AlertTriangle size={18} />
                        <span>{highPriorityCount} high priority case{highPriorityCount > 1 ? 's' : ''} require{highPriorityCount === 1 ? 's' : ''} attention</span>
                    </div>
                )}

                {/* Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card border-blue" onClick={() => navigate('/my-reports')}>
                        <div className="icon-wrapper bg-blue-light">
                            <TrendingUp size={20} className="text-blue" />
                        </div>
                        <h2>{totalCount}</h2>
                        <p>Total</p>
                    </div>

                    <div className="stat-card border-orange" onClick={() => navigate('/my-reports')}>
                        <div className="icon-wrapper bg-orange-light">
                            <AlertCircle size={20} className="text-orange" />
                        </div>
                        <h2>{activeCount}</h2>
                        <p>Active</p>
                    </div>

                    <div className="stat-card border-purple" onClick={() => navigate('/my-reports')}>
                        <div className="icon-wrapper bg-purple-light">
                            <Clock size={20} className="text-purple" />
                        </div>
                        <h2>{pendingCount}</h2>
                        <p>Pending</p>
                    </div>

                    <div className="stat-card border-green" onClick={() => navigate('/my-reports')}>
                        <div className="icon-wrapper bg-green-light">
                            <CheckCircle2 size={20} className="text-green" />
                        </div>
                        <h2>{resolvedCount}</h2>
                        <p>Resolved</p>
                    </div>
                </div>

                {/* Blue Info Banner */}
                {activeCount > 0 && (
                    <div className="alert-banner info-banner">
                        <Search size={18} />
                        <span>{activeCount} case{activeCount > 1 ? 's' : ''} under investigation / action</span>
                    </div>
                )}

                {/* Quick Actions */}
                <div className="section">
                    <h3 className="section-title">Quick Actions</h3>
                    <div className="actions-grid">
                        <button className="action-card primary" onClick={() => navigate('/new-report')}>
                            <Edit3 size={24} />
                            <span>File Report</span>
                        </button>
                        <button className="action-card" onClick={() => navigate('/my-reports')}>
                            <ClipboardList size={24} className="text-green-dark" />
                            <span>My Reports</span>
                        </button>
                        <button className="action-card" onClick={() => navigate('/help')}>
                            <Phone size={24} className="text-red" />
                            <span>Emergency</span>
                        </button>
                        <button className="action-card" onClick={() => navigate('/help')}>
                            <HelpCircle size={24} className="text-gold" />
                            <span>Help & FAQ</span>
                        </button>
                    </div>
                </div>

                {/* How It Works */}
                <div className="section">
                    <div className="card how-it-works">
                        <h3 className="section-title mb-4">How It Works</h3>
                        <div className="steps-container">
                            <div className="step">
                                <div className="step-number bg-navy">1</div>
                                <p>Submit your complaint</p>
                            </div>
                            <div className="step">
                                <div className="step-number bg-navy">2</div>
                                <p>Auto-routed to correct dept</p>
                            </div>
                            <div className="step">
                                <div className="step-number bg-navy">3</div>
                                <p>Officer assigned & investigates</p>
                            </div>
                            <div className="step">
                                <div className="step-number bg-navy">4</div>
                                <p>Action taken & resolved</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Reports Header */}
                <div className="section section-header">
                    <h3 className="section-title">Recent Reports</h3>
                    <button className="view-all" onClick={() => navigate('/my-reports')}>View All &gt;</button>
                </div>
            </main>
        </div>
    );
}

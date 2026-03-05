import { ArrowLeft, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ReportCard from '../../components/ReportCard/ReportCard';
import './MyReports.css';

import { ReportController } from '../../controllers/ReportController';

export default function MyReports() {
    const navigate = useNavigate();
    const dynamicReports = ReportController.getUserReports();
    const staticReports = ReportController.getStaticReports();

    return (
        <div className="reports-page">
            {/* Mini Header unlike Home */}
            <header className="page-header bg-navy text-white">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title">
                    <span>GovConnect SL Complaints</span>
                </div>
                <button className="chat-btn">
                    <MessageSquare size={24} />
                </button>
            </header>

            <main className="reports-content content-padding">
                <h2 className="title-large">Recent Reports</h2>

                {/* Newly submitted dynamic reports from controller */}
                {dynamicReports.map((report: any) => (
                    <ReportCard
                        key={report.id}
                        {...report}
                    />
                ))}

                {/* Static reports from controller */}
                {staticReports.map((report: any) => (
                    <ReportCard
                        key={report.id}
                        {...report}
                    />
                ))}
            </main>
        </div>
    );
}

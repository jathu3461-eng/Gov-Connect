/**
 * ReportController.ts
 * Manages the logic for reports (saving, loading, etc.)
 */

export const ReportController = {
    // Save a new report to localStorage
    saveReport: (newReport: any) => {
        try {
            const existingReports = JSON.parse(localStorage.getItem('user_reports') || '[]');
            localStorage.setItem('user_reports', JSON.stringify([newReport, ...existingReports]));
            return true;
        } catch (error) {
            console.error("Error saving report:", error);
            return false;
        }
    },

    // Get all user reports
    getUserReports: () => {
        try {
            return JSON.parse(localStorage.getItem('user_reports') || '[]');
        } catch (error) {
            console.error("Error getting reports:", error);
            return [];
        }
    },

    // Get static/mock reports for initial display
    getStaticReports: () => {
        return [
            {
                id: "GC-2026-001247",
                title: "Road damage on Galle Road near Colombo 04",
                status: "Under Review",
                urgency: "Medium",
                assignee: "Mrs. Dilani Gunawardena",
                routedTo: "Local Government Authority",
                progress: 25,
                category: "Public / Civilian",
                location: "Galle Road, Colombo 04",
                date: "Feb 14, 2026"
            },
            {
                id: "GC-2026-001198",
                title: "Corruption at Divisional Secretariat Office",
                status: "Investigation",
                urgency: "High",
                assignee: "Mr. Ravi Karunaratne",
                routedTo: "Anti-Corruption Commission",
                progress: 55,
                category: "Government Issues",
                location: "Unknown",
                date: "Feb 12, 2026",
                isAnon: true
            }
        ];
    },

    // Calculate dynamic stats
    calculateStats: () => {
        const staticReports = ReportController.getStaticReports();
        const dynamicReports = ReportController.getUserReports();
        const allReports = [...staticReports, ...dynamicReports];

        const totalCount = allReports.length;
        const resolvedCount = allReports.filter((r: any) => r.status === 'Resolved' || r.status === 'Closed').length;
        const pendingCount = allReports.filter((r: any) => r.status === 'Under Review' || r.status === 'Pending Assignment').length;
        const activeCount = totalCount - resolvedCount;
        const highPriorityCount = allReports.filter((r: any) => r.urgency === 'High' || r.urgency === 'Urgent').length;

        return {
            total: totalCount,
            active: activeCount,
            pending: pendingCount,
            resolved: resolvedCount,
            highPriority: highPriorityCount
        };
    }
};

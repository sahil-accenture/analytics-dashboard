import { Request, Response, Router } from 'express';
import { ReportService } from '../services/reportService';

export class DashboardController {
    private reportService: ReportService;

    constructor() {
        this.reportService = new ReportService();
    }

    public async getReports(req: Request, res: Response): Promise<void> {
        try {
            const filters = req.query;
            const reports = await this.reportService.generateReport(filters);
            res.status(200).json(reports);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving reports', error });
        }
    }

    public async getDashboardData(req: Request, res: Response): Promise<void> {
        try {
            const data = await this.reportService.generateReport({});
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving dashboard data', error });
        }
    }
}

// Create router instance
const dashboardRouter = Router();
const dashboardController = new DashboardController();

// Define routes
dashboardRouter.get('/reports', (req, res) => dashboardController.getReports(req, res));
dashboardRouter.get('/data', (req, res) => dashboardController.getDashboardData(req, res));

// Seed endpoint to populate test data
dashboardRouter.post('/seed', async (req, res) => {
    try {
        const { AnalyticsRepo } = await import('../repositories/analyticsRepo');
        const repo = new AnalyticsRepo();
        
        // Sample analytics data
        const sampleData = [
            { metric: 'revenue', value: 12500, period: '2024-Q1', region: 'North' },
            { metric: 'revenue', value: 15800, period: '2024-Q2', region: 'North' },
            { metric: 'revenue', value: 18200, period: '2024-Q3', region: 'South' },
            { metric: 'users', value: 2500, period: '2024-Q1', region: 'East' },
            { metric: 'users', value: 3200, period: '2024-Q2', region: 'West' },
        ];

        for (const data of sampleData) {
            await repo.saveAnalyticsData(data);
        }

        res.status(200).json({ 
            message: 'Database seeded successfully', 
            count: sampleData.length,
            database: 'analytics_dashboard',
            collection: 'analytics'
        });
    } catch (error) {
        res.status(500).json({ message: 'Error seeding database', error });
    }
});

// Export the router
export { dashboardRouter };
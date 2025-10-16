import { Request, Response } from 'express';
import { ReportService } from '../services/reportService';

export class DashboardController {
    private reportService: ReportService;

    constructor() {
        this.reportService = new ReportService();
    }

    public async getReports(req: Request, res: Response): Promise<void> {
        try {
            const filters = req.query;
            const reports = await this.reportService.generateReports(filters);
            res.status(200).json(reports);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving reports', error });
        }
    }

    public async getDashboardData(req: Request, res: Response): Promise<void> {
        try {
            const data = await this.reportService.getDashboardData();
            res.status(200).json(data);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving dashboard data', error });
        }
    }
}
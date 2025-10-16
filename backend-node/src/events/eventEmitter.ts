import { EventEmitter } from 'events';

const eventEmitter = new EventEmitter();

import { EventEmitter } from 'events';
import axios from 'axios';

/**
 * Observer Pattern - Event-Driven Architecture
 * Emits events to notify other services (e.g., Python analytics service)
 */

class AnalyticsEventEmitter extends EventEmitter {
  private pythonServiceUrl: string;

  constructor() {
    super();
    this.pythonServiceUrl = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';
    this.setupListeners();
  }

  private setupListeners() {
    // Listen for data ingestion events
    this.on('data:ingested', async (data) => {
      console.log('📊 Data ingestion event triggered');
      await this.notifyPythonService(data);
    });

    // Listen for analytics computation requests
    this.on('analytics:compute', async (data) => {
      console.log('🧮 Analytics computation requested');
      await this.requestAnalytics(data);
    });
  }

  private async notifyPythonService(data: any) {
    try {
      const response = await axios.post(`${this.pythonServiceUrl}/api/analytics/process`, {
        data,
        timestamp: new Date().toISOString()
      });
      console.log('✅ Python service notified:', response.data);
    } catch (error) {
      console.error('❌ Failed to notify Python service:', error);
    }
  }

  private async requestAnalytics(data: any) {
    try {
      const response = await axios.post(`${this.pythonServiceUrl}/api/analytics/compute`, data);
      console.log('✅ Analytics computed:', response.data);
      this.emit('analytics:ready', response.data);
    } catch (error) {
      console.error('❌ Failed to compute analytics:', error);
    }
  }
}

export const eventEmitter = new AnalyticsEventEmitter();
eventEmitter.on('dataIngested', (data) => {
    console.log('New data ingested:', data);
    // Additional logic to notify analytics service can be added here
});

export default eventEmitter;
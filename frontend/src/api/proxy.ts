import axios from 'axios';

/**
 * API Client for Analytics Dashboard
 */

const API_BASE_URL = (window as any).ENV?.REACT_APP_API_URL || 'http://localhost:5000';

// Analytics API
export const analyticsAPI = {
  async getAnalytics(dateRange: string, filters: any) {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/analytics`, {
        params: { dateRange, filters: JSON.stringify(filters) }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw error;
    }
  },

  async getKPIs() {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/kpis`);
      return response.data;
    } catch (error) {
      console.error('Error fetching KPIs:', error);
      throw error;
    }
  },

  async ingestData(data: any) {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/dashboard/ingest`, { data });
      return response.data;
    } catch (error) {
      console.error('Error ingesting data:', error);
      throw error;
    }
  },

  async generateReport(type: string) {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/report/${type}`);
      return response.data;
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  }
};

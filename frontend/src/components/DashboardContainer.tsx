import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/index.ts';
import { setAnalyticsData, setKPIs, setLoading, setError } from '../store/index.ts';
import { analyticsAPI } from '../api/proxy.ts';
import FilterPanel from './FilterPanel.tsx';

/**
 * Container Component - Container-Presenter Pattern
 * Handles data fetching and state management
 */

interface KPI {
  name: string;
  value: string | number;
  change: string;
}

const DashboardContainer: React.FC = () => {
  const dispatch = useDispatch();
  const { analytics, kpis, filters, loading, error } = useSelector((state: RootState) => state.dashboard);

  // Fetch data
  const fetchData = async () => {
    try {
      dispatch(setLoading(true));
      
      // For now, use mock data to get the app running
      const mockAnalytics = {
        charts: [
          {
            type: 'line',
            title: 'Revenue Trend',
            data: [
              { date: '2025-10-08', value: 5420 },
              { date: '2025-10-09', value: 6780 },
              { date: '2025-10-10', value: 7230 },
              { date: '2025-10-11', value: 6950 },
              { date: '2025-10-12', value: 8100 },
              { date: '2025-10-13', value: 8820 },
              { date: '2025-10-14', value: 9150 }
            ]
          }
        ],
        tables: [],
        summary: { totalRecords: 1520 }
      };

      const mockKPIs = [
        { name: 'Total Revenue', value: '$125,000', change: '+12.5%' },
        { name: 'Active Users', value: '8,542', change: '+8.3%' },
        { name: 'Conversion Rate', value: '3.24%', change: '+0.5%' },
        { name: 'Avg Session Time', value: '4m 32s', change: '-2.1%' }
      ];

      dispatch(setAnalyticsData(mockAnalytics));
      dispatch(setKPIs(mockKPIs));
      
      // Uncomment when backend is running:
      // const analyticsData = await analyticsAPI.getAnalytics(filters.dateRange, filters);
      // dispatch(setAnalyticsData(analyticsData.data));
      // const kpisData = await analyticsAPI.getKPIs();
      // dispatch(setKPIs(kpisData.data));
      
    } catch (err: any) {
      dispatch(setError(err.message || 'Failed to fetch data'));
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  const handleFilterChange = (newFilters: any) => {
    dispatch({ type: 'UPDATE_FILTERS', payload: newFilters });
  };

  if (error) {
    return (
      <div className="error-container">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
        <button onClick={fetchData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Filter Panel */}
      <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
      
      {/* KPI Section */}
      <div className="kpi-section">
        <h2>Key Performance Indicators</h2>
        <div className="kpi-grid">
          {kpis.map((kpi: KPI, index: number) => (
            <div key={index} className="kpi-card">
              <h3>{kpi.name}</h3>
              <div className="kpi-value">{kpi.value}</div>
              <div className={`kpi-change ${kpi.change.startsWith('+') ? 'positive' : 'negative'}`}>
                {kpi.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="charts-section">
          <h2>Analytics Visualization</h2>
          <div className="charts-grid">
            {analytics.charts?.map((chart: any, index: number) => (
              <div key={index} className="chart-wrapper">
                <h3>{chart.title}</h3>
                <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px', textAlign: 'center' }}>
                  <p>Chart: {chart.type}</p>
                  <p>Data points: {chart.data?.length || 0}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Note: Chart.js integration ready. Data: {JSON.stringify(chart.data?.[0] || {})}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardContainer;
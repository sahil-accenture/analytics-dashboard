import React, { useState } from 'react';

/**
 * Presenter Component - Container-Presenter Pattern
 * Pure UI component for filters
 */

interface FilterPanelProps {
  filters: {
    dateRange: { start: string; end: string };
    metrics: string[];
  };
  onFilterChange: (newFilters: any) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange }) => {
  const [startDate, setStartDate] = useState(filters.dateRange.start);
  const [endDate, setEndDate] = useState(filters.dateRange.end);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(filters.metrics);

  const metrics = ['revenue', 'users', 'sessions', 'conversions'];

  const handleApplyFilters = () => {
    onFilterChange({
      dateRange: { start: startDate, end: endDate },
      metrics: selectedMetrics
    });
  };

  const toggleMetric = (metric: string) => {
    if (selectedMetrics.includes(metric)) {
      setSelectedMetrics(selectedMetrics.filter(m => m !== metric));
    } else {
      setSelectedMetrics([...selectedMetrics, metric]);
    }
  };

  return (
    <div className="filter-panel">
      <h3>Filters</h3>
      
      <div className="filter-group">
        <label>Date Range:</label>
        <div className="date-inputs">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span>to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Metrics:</label>
        <div className="metrics-checkboxes">
          {metrics.map((metric) => (
            <label key={metric} className="checkbox-label">
              <input
                type="checkbox"
                checked={selectedMetrics.includes(metric)}
                onChange={() => toggleMetric(metric)}
              />
              {metric.charAt(0).toUpperCase() + metric.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <button className="apply-button" onClick={handleApplyFilters}>
        Apply Filters
      </button>
    </div>
  );
};

export default FilterPanel;
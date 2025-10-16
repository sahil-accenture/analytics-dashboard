import React from 'react';
import { Pie } from 'react-chartjs-2';

interface PieChartProps {
    data: {
        labels: string[];
        datasets: {
            data: number[];
            backgroundColor: string[];
            hoverBackgroundColor: string[];
        }[];
    };
}

const PieChart: React.FC<PieChartProps> = ({ data }) => {
    return (
        <div>
            <h2>Pie Chart</h2>
            <Pie data={data} />
        </div>
    );
};

export default PieChart;
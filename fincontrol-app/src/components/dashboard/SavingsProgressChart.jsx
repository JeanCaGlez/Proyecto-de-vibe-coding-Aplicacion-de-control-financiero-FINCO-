import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, PointElement, LineElement,
    Title, Tooltip, Legend, Filler,
} from 'chart.js';
import Card from '../ui/Card';
import { getMonthName } from '../../data/models';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function SavingsProgressChart({ monthlyBreakdown }) {
    const labels = monthlyBreakdown.map((m) => getMonthName(m.month));

    // Simulated savings goal (constant) and actual savings (cumulative surplus)
    const savingsGoal = 2000;
    let runningActual = 0;
    const actualSavings = monthlyBreakdown.map((m) => {
        runningActual += Math.max(0, m.income - m.expense);
        return Math.min(runningActual, 2000);
    });

    const data = {
        labels,
        datasets: [
            {
                label: 'Meta de Ahorro',
                data: labels.map(() => savingsGoal),
                borderColor: '#EF4444',
                backgroundColor: 'rgba(239, 68, 68, 0.05)',
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false,
            },
            {
                label: 'Ahorro Real',
                data: actualSavings,
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 2,
                pointRadius: 3,
                pointBackgroundColor: '#10B981',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                align: 'end',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 12,
                    font: { family: 'Inter', size: 11 },
                },
            },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#111827',
                bodyColor: '#6B7280',
                borderColor: '#E5E7EB',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 11 }, color: '#9CA3AF' },
            },
            y: {
                grid: { color: 'rgba(0,0,0,0.04)' },
                ticks: { font: { family: 'Inter', size: 11 }, color: '#9CA3AF' },
                beginAtZero: true,
            },
        },
    };

    return (
        <Card
            title="Progreso de Ahorro"
            headerRight={
                <select className="chart-select">
                    <option>Anual</option>
                    <option>Mensual</option>
                </select>
            }
        >
            <div style={{ height: '280px' }}>
                <Line data={data} options={options} />
            </div>
        </Card>
    );
}

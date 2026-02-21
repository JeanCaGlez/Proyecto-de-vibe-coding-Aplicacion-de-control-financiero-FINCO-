import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement,
    Title, Tooltip, Legend,
} from 'chart.js';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Download } from 'lucide-react';
import { getMonthName } from '../../data/models';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function CashflowChart({ monthlyBreakdown }) {
    const labels = monthlyBreakdown.map((m) => getMonthName(m.month));

    const data = {
        labels,
        datasets: [
            {
                label: 'Ingresos',
                data: monthlyBreakdown.map((m) => m.income),
                backgroundColor: 'rgba(99, 102, 241, 0.85)',
                borderRadius: 4,
                barPercentage: 0.6,
                categoryPercentage: 0.7,
            },
            {
                label: 'Gastos',
                data: monthlyBreakdown.map((m) => -m.expense),
                backgroundColor: 'rgba(165, 180, 252, 0.7)',
                borderRadius: 4,
                barPercentage: 0.6,
                categoryPercentage: 0.7,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                align: 'start',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 16,
                    font: { family: 'Inter', size: 12 },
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
                usePointStyle: true,
                callbacks: {
                    label: (ctx) => {
                        const val = Math.abs(ctx.parsed.y);
                        return ` ${ctx.dataset.label}: $${val.toLocaleString()}`;
                    },
                },
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 11 }, color: '#9CA3AF' },
            },
            y: {
                grid: { color: 'rgba(0,0,0,0.04)' },
                ticks: {
                    font: { family: 'Inter', size: 11 },
                    color: '#9CA3AF',
                    callback: (val) => {
                        if (val >= 1000 || val <= -1000) return `${val / 1000}k`;
                        return val;
                    },
                },
            },
        },
    };

    return (
        <Card
            title="Cashflow"
            headerRight={
                <div className="flex items-center gap-2">
                    <select className="chart-select">
                        <option>Anual</option>
                        <option>Mensual</option>
                    </select>
                    <Button variant="primary" size="sm" icon={Download}>Exportar</Button>
                </div>
            }
        >
            <div style={{ height: '280px' }}>
                <Bar data={data} options={options} />
            </div>
        </Card>
    );
}

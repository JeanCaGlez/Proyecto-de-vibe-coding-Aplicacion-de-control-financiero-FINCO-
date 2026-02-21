import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, BarElement,
    Title, Tooltip, Legend,
} from 'chart.js';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Download } from 'lucide-react';
import { formatCurrency, DAY_NAMES } from '../../data/models';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function IncomeExpensesChart({ currentMonthTransactions }) {
    // Group by day of week for the last 7 days
    const now = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        days.push(d);
    }

    const labels = days.map((d) => DAY_NAMES[d.getDay()]);

    const incomeByDay = days.map((d) => {
        return currentMonthTransactions
            .filter((t) => {
                const td = new Date(t.date);
                return td.toDateString() === d.toDateString() && t.type === 'income';
            })
            .reduce((s, t) => s + t.amount, 0);
    });

    const expenseByDay = days.map((d) => {
        return currentMonthTransactions
            .filter((t) => {
                const td = new Date(t.date);
                return td.toDateString() === d.toDateString() && t.type === 'expense';
            })
            .reduce((s, t) => s + Math.abs(t.amount), 0);
    });

    const totalBalance = currentMonthTransactions.reduce((s, t) => s + t.amount, 0);

    const data = {
        labels,
        datasets: [
            {
                label: 'Ingresos',
                data: incomeByDay,
                backgroundColor: 'rgba(99, 102, 241, 0.85)',
                borderRadius: 4,
                barPercentage: 0.5,
            },
            {
                label: 'Gastos',
                data: expenseByDay,
                backgroundColor: 'rgba(165, 180, 252, 0.7)',
                borderRadius: 4,
                barPercentage: 0.5,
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
            title="Ingresos vs. Gastos"
            subtitle={`Balance Total: ${formatCurrency(totalBalance)}`}
            headerRight={
                <div className="flex items-center gap-2">
                    <select className="chart-select">
                        <option>Últimos 7 Días</option>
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

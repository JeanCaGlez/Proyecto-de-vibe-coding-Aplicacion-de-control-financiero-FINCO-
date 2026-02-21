import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import Card from '../ui/Card';
import { formatCurrency } from '../../data/models';
import './SpendingBreakdown.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const CHART_COLORS = [
    '#F59E0B', '#10B981', '#6366F1', '#3B82F6',
    '#EC4899', '#EF4444', '#8B5CF6', '#14B8A6',
];

export default function SpendingBreakdownChart({ spendingByCategory }) {
    const totalExpense = spendingByCategory.reduce((s, c) => s + c.amount, 0);
    const topCategories = spendingByCategory.slice(0, 6);

    const data = {
        labels: topCategories.map((c) => c.name),
        datasets: [{
            data: topCategories.map((c) => c.amount),
            backgroundColor: CHART_COLORS.slice(0, topCategories.length),
            borderWidth: 0,
            hoverOffset: 8,
        }],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#111827',
                bodyColor: '#6B7280',
                borderColor: '#E5E7EB',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                callbacks: {
                    label: (ctx) => {
                        const pct = totalExpense > 0
                            ? ((ctx.parsed / totalExpense) * 100).toFixed(0)
                            : 0;
                        return ` ${ctx.label}: ${formatCurrency(ctx.parsed)} (${pct}%)`;
                    },
                },
            },
        },
    };

    return (
        <Card
            title="Desglose de Gastos"
            headerRight={
                <select className="chart-select">
                    <option>Este mes</option>
                    <option>Hoy</option>
                </select>
            }
        >
            <div className="spending-breakdown">
                <div className="spending-breakdown__chart">
                    <Doughnut data={data} options={options} />
                    <div className="spending-breakdown__center">
                        <span className="text-xs text-secondary">Gasto Total</span>
                        <span className="text-xl font-bold">{formatCurrency(totalExpense)}</span>
                    </div>
                </div>
                <div className="spending-breakdown__legend">
                    {topCategories.map((cat, i) => {
                        const pct = totalExpense > 0
                            ? ((cat.amount / totalExpense) * 100).toFixed(0)
                            : 0;
                        return (
                            <div key={cat.name} className="spending-breakdown__item">
                                <div
                                    className="spending-breakdown__color"
                                    style={{ backgroundColor: CHART_COLORS[i] }}
                                />
                                <div className="spending-breakdown__info">
                                    <span className="font-semibold">{formatCurrency(cat.amount)}</span>
                                    <span className="text-xs text-secondary">{cat.name}</span>
                                </div>
                                <span className="text-sm text-secondary">{pct}%</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}

import Card from '../ui/Card';
import { formatCurrency } from '../../data/models';
import './DebtOverview.css';

export default function DebtOverviewWidget({ debts }) {
    if (!debts || debts.length === 0) {
        return (
            <Card title="Resumen de Deudas">
                <p className="text-secondary text-sm">No tienes deudas registradas 🎉</p>
            </Card>
        );
    }

    return (
        <div className="debt-overview">
            <h2 className="debt-overview__title">Resumen de Deudas</h2>
            <div className="debt-overview__cards">
                {debts.map((debt) => (
                    <div key={debt.id} className="debt-card">
                        <div className="debt-card__header">
                            <span className="debt-card__icon">{debt.icon || '💳'}</span>
                            <div>
                                <span className="debt-card__name">{debt.name}</span>
                                {debt.interestRate && (
                                    <span className="debt-card__rate">Tasa: {debt.interestRate}%</span>
                                )}
                            </div>
                        </div>
                        <span className="debt-card__amount">{formatCurrency(debt.amount)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

import Card from '../ui/Card';
import { Settings, Info } from 'lucide-react';
import { formatCurrency, formatPercent } from '../../data/models';
import './IndicatorCard.css';

export default function IndicatorCard({ indicator, onConfigure }) {
    const { name, description, formula, value, unit, status, thresholds } = indicator;

    function formatValue() {
        if (unit === '$') return formatCurrency(value);
        if (unit === '%') return formatPercent(value);
        return `${value.toFixed(1)}${unit}`;
    }

    // Compute progress bar width (normalize based on thresholds)
    function getProgressPercent() {
        if (unit === '%') return Math.min(Math.max(value, 0), 100);
        if (unit === ' meses') return Math.min((value / 12) * 100, 100);
        return 50; // For absolute values like net worth, just use 50%
    }

    const statusColors = {
        healthy: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
    };

    const statusLabels = {
        healthy: 'Saludable',
        warning: 'Atención',
        danger: 'Crítico',
    };

    const statusBackgrounds = {
        healthy: 'var(--color-success-light)',
        warning: 'var(--color-warning-light)',
        danger: 'var(--color-danger-light)',
    };

    return (
        <div className={`indicator-card indicator-card--${status}`}>
            <div className="indicator-card__header">
                <div className="indicator-card__title-row">
                    <h3 className="indicator-card__name">{name}</h3>
                    <button
                        className="indicator-card__config-btn"
                        onClick={onConfigure}
                        aria-label="Configurar"
                    >
                        <Settings size={14} />
                    </button>
                </div>
                <span
                    className="indicator-card__status"
                    style={{
                        backgroundColor: statusBackgrounds[status],
                        color: statusColors[status],
                    }}
                >
                    {statusLabels[status]}
                </span>
            </div>

            <div className="indicator-card__value" style={{ color: statusColors[status] }}>
                {formatValue()}
            </div>

            {/* Progress bar */}
            <div className="indicator-card__progress-track">
                <div
                    className="indicator-card__progress-fill"
                    style={{
                        width: `${getProgressPercent()}%`,
                        backgroundColor: statusColors[status],
                    }}
                />
            </div>

            <p className="indicator-card__description">{description}</p>

            {/* Thresholds info */}
            <div className="indicator-card__thresholds">
                <Info size={12} />
                <span className="indicator-card__formula" title={formula}>
                    Bueno: {thresholds.good}{unit === '%' || unit === ' meses' ? unit : ''} |
                    Alerta: {thresholds.warning}{unit === '%' || unit === ' meses' ? unit : ''} |
                    Crítico: {thresholds.danger}{unit === '%' || unit === ' meses' ? unit : ''}
                </span>
            </div>

            {/* Top category note for category_spending */}
            {indicator.topCategoryName && (
                <div className="indicator-card__note">
                    Mayor gasto: <strong>{indicator.topCategoryName}</strong>
                </div>
            )}
        </div>
    );
}

import { useState } from 'react';
import { useIndicators } from '../../data/dataHooks';
import IndicatorCard from '../../components/indicators/IndicatorCard';
import IndicatorSettingsModal from '../../components/indicators/IndicatorSettingsModal';
import Button from '../../components/ui/Button';
import { Settings, RotateCcw } from 'lucide-react';
import './IndicatorsPage.css';

export default function IndicatorsPage() {
    const {
        indicators,
        primaryIndicators,
        secondaryIndicators,
        updateIndicatorConfig,
        resetIndicatorConfig,
    } = useIndicators();

    const [showSettings, setShowSettings] = useState(false);
    const [settingsIndicatorId, setSettingsIndicatorId] = useState(null);

    function handleOpenSettings(indicatorId) {
        setSettingsIndicatorId(indicatorId);
        setShowSettings(true);
    }

    function handleCloseSettings() {
        setShowSettings(false);
        setSettingsIndicatorId(null);
    }

    return (
        <div className="indicators-page">
            {/* Header */}
            <div className="indicators-page__header">
                <div>
                    <h1 className="text-2xl font-bold">Indicadores Financieros</h1>
                    <p className="text-secondary text-sm mt-1">
                        Monitorea tu salud financiera con KPIs personalizables
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" icon={RotateCcw} onClick={resetIndicatorConfig}>
                        Restaurar
                    </Button>
                    <Button variant="outline" size="md" icon={Settings} onClick={() => { setSettingsIndicatorId(null); setShowSettings(true); }}>
                        Configurar
                    </Button>
                </div>
            </div>

            {/* Primary Indicators */}
            {primaryIndicators.length > 0 && (
                <section className="indicators-section">
                    <h2 className="indicators-section__title">
                        <span className="indicators-section__badge indicators-section__badge--primary">Primarios</span>
                        Indicadores Clave
                    </h2>
                    <div className="indicators-grid">
                        {primaryIndicators.map((indicator) => (
                            <IndicatorCard
                                key={indicator.id}
                                indicator={indicator}
                                onConfigure={() => handleOpenSettings(indicator.id)}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* Secondary Indicators */}
            {secondaryIndicators.length > 0 && (
                <section className="indicators-section">
                    <h2 className="indicators-section__title">
                        <span className="indicators-section__badge indicators-section__badge--secondary">Secundarios</span>
                        Indicadores Complementarios
                    </h2>
                    <div className="indicators-grid">
                        {secondaryIndicators.map((indicator) => (
                            <IndicatorCard
                                key={indicator.id}
                                indicator={indicator}
                                onConfigure={() => handleOpenSettings(indicator.id)}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* No indicators visible */}
            {primaryIndicators.length === 0 && secondaryIndicators.length === 0 && (
                <div className="indicators-empty">
                    <p>No hay indicadores visibles.</p>
                    <Button variant="primary" onClick={() => { setSettingsIndicatorId(null); setShowSettings(true); }}>
                        Configurar Indicadores
                    </Button>
                </div>
            )}

            {/* Settings Modal */}
            <IndicatorSettingsModal
                isOpen={showSettings}
                onClose={handleCloseSettings}
                indicators={indicators}
                selectedIndicatorId={settingsIndicatorId}
                onUpdate={updateIndicatorConfig}
            />
        </div>
    );
}

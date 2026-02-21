import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import './IndicatorSettingsModal.css';

export default function IndicatorSettingsModal({
    isOpen,
    onClose,
    indicators,
    selectedIndicatorId,
    onUpdate,
}) {
    const [editingId, setEditingId] = useState(null);
    const [editThresholds, setEditThresholds] = useState({});

    useEffect(() => {
        if (selectedIndicatorId) {
            setEditingId(selectedIndicatorId);
            const ind = indicators.find((i) => i.id === selectedIndicatorId);
            if (ind) setEditThresholds({ ...ind.thresholds });
        } else {
            setEditingId(null);
        }
    }, [selectedIndicatorId, indicators]);

    function handleToggleVisibility(indicatorId, currentVisible) {
        onUpdate(indicatorId, { visible: !currentVisible });
    }

    function handleChangeClassification(indicatorId, classification) {
        onUpdate(indicatorId, { classification });
    }

    function handleSaveThresholds() {
        if (editingId) {
            onUpdate(editingId, { thresholds: editThresholds });
            setEditingId(null);
        }
    }

    function handleStartEditing(indicator) {
        setEditingId(indicator.id);
        setEditThresholds({ ...indicator.thresholds });
    }

    // If editing a specific indicator's thresholds
    if (editingId) {
        const indicator = indicators.find((i) => i.id === editingId);
        if (!indicator) return null;

        return (
            <Modal
                isOpen={isOpen}
                onClose={onClose}
                title={`Configurar: ${indicator.name}`}
                size="sm"
            >
                <div className="indicator-settings-edit">
                    <p className="text-sm text-secondary mb-4">{indicator.description}</p>
                    <p className="text-xs text-secondary mb-4">
                        <strong>Fórmula:</strong> {indicator.formula}
                    </p>

                    {/* Visibility */}
                    <div className="settings-field">
                        <label className="settings-field__label">Visibilidad</label>
                        <button
                            className={`settings-toggle ${indicator.visible ? 'settings-toggle--on' : ''}`}
                            onClick={() => handleToggleVisibility(indicator.id, indicator.visible)}
                        >
                            {indicator.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                            {indicator.visible ? 'Visible' : 'Oculto'}
                        </button>
                    </div>

                    {/* Classification */}
                    <div className="settings-field">
                        <label className="settings-field__label">Clasificación</label>
                        <div className="settings-classification">
                            <button
                                className={`settings-class-btn ${indicator.classification === 'primary' ? 'settings-class-btn--active' : ''}`}
                                onClick={() => handleChangeClassification(indicator.id, 'primary')}
                            >
                                <ArrowUp size={14} />
                                Primario
                            </button>
                            <button
                                className={`settings-class-btn ${indicator.classification === 'secondary' ? 'settings-class-btn--active' : ''}`}
                                onClick={() => handleChangeClassification(indicator.id, 'secondary')}
                            >
                                <ArrowDown size={14} />
                                Secundario
                            </button>
                        </div>
                    </div>

                    {/* Thresholds */}
                    <div className="settings-field">
                        <label className="settings-field__label">Umbrales</label>
                        <div className="settings-thresholds">
                            <div className="threshold-field threshold-field--good">
                                <label>✅ Bueno</label>
                                <input
                                    type="number"
                                    value={editThresholds.good ?? ''}
                                    onChange={(e) => setEditThresholds((prev) => ({ ...prev, good: Number(e.target.value) }))}
                                    className="form-field__input"
                                />
                            </div>
                            <div className="threshold-field threshold-field--warning">
                                <label>⚠️ Alerta</label>
                                <input
                                    type="number"
                                    value={editThresholds.warning ?? ''}
                                    onChange={(e) => setEditThresholds((prev) => ({ ...prev, warning: Number(e.target.value) }))}
                                    className="form-field__input"
                                />
                            </div>
                            <div className="threshold-field threshold-field--danger">
                                <label>🔴 Crítico</label>
                                <input
                                    type="number"
                                    value={editThresholds.danger ?? ''}
                                    onChange={(e) => setEditThresholds((prev) => ({ ...prev, danger: Number(e.target.value) }))}
                                    className="form-field__input"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="settings-actions">
                        <Button variant="ghost" onClick={() => { if (selectedIndicatorId) { onClose(); } else { setEditingId(null); } }}>
                            Volver
                        </Button>
                        <Button variant="primary" onClick={handleSaveThresholds}>Guardar</Button>
                    </div>
                </div>
            </Modal>
        );
    }

    // Overview of all indicators
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Configurar Indicadores" size="lg">
            <div className="indicator-settings-list">
                <p className="text-sm text-secondary mb-4">
                    Selecciona qué indicadores ver, clasifícalos como primarios o secundarios, y ajusta sus umbrales.
                </p>
                <table className="settings-table">
                    <thead>
                        <tr>
                            <th>Indicador</th>
                            <th>Visible</th>
                            <th>Clasificación</th>
                            <th>Umbrales</th>
                        </tr>
                    </thead>
                    <tbody>
                        {indicators.map((ind) => (
                            <tr key={ind.id} className="settings-table__row">
                                <td>
                                    <div className="settings-indicator-info">
                                        <span className="font-medium">{ind.name}</span>
                                        <span className="text-xs text-secondary">{ind.description}</span>
                                    </div>
                                </td>
                                <td>
                                    <button
                                        className={`settings-toggle ${ind.visible ? 'settings-toggle--on' : ''}`}
                                        onClick={() => handleToggleVisibility(ind.id, ind.visible)}
                                    >
                                        {ind.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                                    </button>
                                </td>
                                <td>
                                    <select
                                        className="chart-select"
                                        value={ind.classification}
                                        onChange={(e) => handleChangeClassification(ind.id, e.target.value)}
                                    >
                                        <option value="primary">Primario</option>
                                        <option value="secondary">Secundario</option>
                                    </select>
                                </td>
                                <td>
                                    <Button variant="ghost" size="sm" onClick={() => handleStartEditing(ind)}>
                                        Editar
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Modal>
    );
}

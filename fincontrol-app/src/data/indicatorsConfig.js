/**
 * Indicators Config – FinControl
 * ──────────────────────────────
 * 8 indicadores financieros con fórmulas, umbrales editables,
 * clasificación primario/secundario, y visibilidad configurable.
 */

export const INDICATOR_IDS = {
    SAVINGS_RATE: 'savings_rate',
    DEBT_TO_INCOME: 'debt_to_income',
    EMERGENCY_FUND: 'emergency_fund',
    HOUSING_RATIO: 'housing_ratio',
    NET_WORTH: 'net_worth',
    CATEGORY_SPENDING: 'category_spending',
    NET_CASH_FLOW: 'net_cash_flow',
    BUDGET_COMPLIANCE: 'budget_compliance',
};

/**
 * Definición base de cada indicador (inmutable).
 * Los umbrales, visibilidad y clasificación se almacenan
 * separadamente en localStorage para ser editables.
 */
export const INDICATOR_DEFINITIONS = [
    {
        id: INDICATOR_IDS.SAVINGS_RATE,
        name: 'Tasa de Ahorro',
        description: 'Mide cuánto guardas; clave para riqueza a largo plazo.',
        formula: '(Ingresos - Gastos) / Ingresos × 100',
        unit: '%',
        higherIsBetter: true,
    },
    {
        id: INDICATOR_IDS.DEBT_TO_INCOME,
        name: 'Ratio Deuda/Ingresos (DTI)',
        description: 'Evalúa si tus deudas son sostenibles.',
        formula: '(Pagos mensuales de deudas / Ingresos mensuales) × 100',
        unit: '%',
        higherIsBetter: false,
    },
    {
        id: INDICATOR_IDS.EMERGENCY_FUND,
        name: 'Fondo de Emergencia',
        description: 'Protege contra imprevistos.',
        formula: 'Ahorros líquidos / Gastos mensuales esenciales',
        unit: ' meses',
        higherIsBetter: true,
    },
    {
        id: INDICATOR_IDS.HOUSING_RATIO,
        name: 'Ratio de Vivienda',
        description: 'Evita sobrecarga en lo básico.',
        formula: 'Gastos de vivienda / Ingresos × 100',
        unit: '%',
        higherIsBetter: false,
    },
    {
        id: INDICATOR_IDS.NET_WORTH,
        name: 'Patrimonio Neto',
        description: 'Muestra progreso general. Meta: +5-10% anual.',
        formula: 'Σ(Activos) - Σ(Pasivos)',
        unit: '$',
        higherIsBetter: true,
    },
    {
        id: INDICATOR_IDS.CATEGORY_SPENDING,
        name: 'Gastos por Categoría (%)',
        description: 'Identifica "fugas" de dinero.',
        formula: 'Gastos en categoría / Total gastos × 100',
        unit: '%',
        higherIsBetter: false,
    },
    {
        id: INDICATOR_IDS.NET_CASH_FLOW,
        name: 'Flujo de Caja Neto',
        description: 'Indica liquidez real.',
        formula: 'Ingresos totales - Gastos totales',
        unit: '$',
        higherIsBetter: true,
    },
    {
        id: INDICATOR_IDS.BUDGET_COMPLIANCE,
        name: 'Cumplimiento de Presupuesto',
        description: 'Mide disciplina financiera.',
        formula: '(Gasto real / Presupuesto) × 100',
        unit: '%',
        higherIsBetter: false,
    },
];

/**
 * Retorna la configuración por defecto de indicadores.
 * El usuario puede modificar thresholds, classification y visible.
 */
export function getDefaultIndicatorConfig() {
    return {
        [INDICATOR_IDS.SAVINGS_RATE]: {
            visible: true,
            classification: 'primary',
            thresholds: { good: 30, warning: 20, danger: 10 },
        },
        [INDICATOR_IDS.DEBT_TO_INCOME]: {
            visible: true,
            classification: 'primary',
            thresholds: { good: 36, warning: 43, danger: 50 },
        },
        [INDICATOR_IDS.EMERGENCY_FUND]: {
            visible: true,
            classification: 'primary',
            thresholds: { good: 6, warning: 3, danger: 1 },
        },
        [INDICATOR_IDS.HOUSING_RATIO]: {
            visible: true,
            classification: 'secondary',
            thresholds: { good: 30, warning: 35, danger: 45 },
        },
        [INDICATOR_IDS.NET_WORTH]: {
            visible: true,
            classification: 'primary',
            thresholds: { good: 0, warning: -5000, danger: -20000 },
        },
        [INDICATOR_IDS.CATEGORY_SPENDING]: {
            visible: true,
            classification: 'secondary',
            thresholds: { good: 15, warning: 20, danger: 30 },
        },
        [INDICATOR_IDS.NET_CASH_FLOW]: {
            visible: true,
            classification: 'secondary',
            thresholds: { good: 500, warning: 0, danger: -500 },
        },
        [INDICATOR_IDS.BUDGET_COMPLIANCE]: {
            visible: true,
            classification: 'secondary',
            thresholds: { good: 100, warning: 110, danger: 130 },
        },
    };
}

/**
 * Models & Constants – FinControl
 * ──────────────────────────────
 * Definiciones de colecciones, tipos de cuenta,
 * categorías por defecto, y helpers de formato.
 */

/* ── Collection Names ── */
export const COLLECTIONS = {
    TRANSACTIONS: 'transactions',
    ACCOUNTS: 'accounts',
    CATEGORIES: 'categories',
    BUDGETS: 'budgets',
};

export const SETTINGS_KEYS = {
    USER_PREFERENCES: 'user_preferences',
    INDICATOR_CONFIG: 'indicator_config',
};

/* ── Account Types ── */
export const ACCOUNT_TYPES = {
    CASH: { key: 'cash', label: 'Efectivo', icon: '💵' },
    CHECKING: { key: 'checking', label: 'Cuenta Corriente', icon: '🏦' },
    SAVINGS: { key: 'savings', label: 'Ahorro', icon: '🐷' },
    CREDIT_CARD: { key: 'credit_card', label: 'Tarjeta de Crédito', icon: '💳' },
    LOAN: { key: 'loan', label: 'Préstamo', icon: '📋' },
    INVESTMENT: { key: 'investment', label: 'Inversión', icon: '📈' },
};

/* ── Transaction Types ── */
export const TRANSACTION_TYPES = {
    INCOME: 'income',
    EXPENSE: 'expense',
};

/* ── Default Categories ── */
export const DEFAULT_CATEGORIES = [
    { name: 'Alimentación', color: '#F59E0B', icon: '🍕' },
    { name: 'Transporte', color: '#6366F1', icon: '🚗' },
    { name: 'Vivienda', color: '#10B981', icon: '🏠' },
    { name: 'Entretenimiento', color: '#EC4899', icon: '🎬' },
    { name: 'Salud', color: '#EF4444', icon: '🏥' },
    { name: 'Educación', color: '#3B82F6', icon: '📚' },
    { name: 'Compras', color: '#8B5CF6', icon: '🛍️' },
    { name: 'Servicios', color: '#14B8A6', icon: '⚡' },
    { name: 'Salario', color: '#22C55E', icon: '💰' },
    { name: 'Freelance', color: '#06B6D4', icon: '💻' },
    { name: 'Inversiones', color: '#F97316', icon: '📊' },
    { name: 'Otros', color: '#6B7280', icon: '📌' },
];

/* ── Formatters ── */
export function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(amount);
}

export function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    }).format(date);
}

export function formatDateShort(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
    }).format(date);
}

export function formatPercent(value) {
    return `${value >= 0 ? '' : ''}${value.toFixed(1)}%`;
}

/* ── Month Helpers ── */
const MONTH_NAMES = [
    'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
    'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];

export function getMonthName(monthIndex) {
    return MONTH_NAMES[monthIndex] || '';
}

export const MONTH_NAMES_FULL = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export const DAY_NAMES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

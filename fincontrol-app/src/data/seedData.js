/**
 * Seed Data – FinControl
 * ──────────────────────
 * Datos de demostración realistas que coinciden
 * con los gráficos del diseño UX (WAYLINE).
 */
import { storageWrapper } from './storageWrapper';
import { COLLECTIONS, SETTINGS_KEYS, DEFAULT_CATEGORIES } from './models';
import { getDefaultIndicatorConfig } from './indicatorsConfig';

export function seedDatabase() {
    if (storageWrapper.isSeeded()) return;

    /* ── Categorías ── */
    const categories = DEFAULT_CATEGORIES.map((cat) =>
        storageWrapper.create(COLLECTIONS.CATEGORIES, cat)
    );

    const findCategory = (name) => categories.find((c) => c.name === name);

    /* ── Cuentas ── */
    const accounts = [
        { name: 'Efectivo', type: 'cash', balance: 1200, icon: '💵' },
        { name: 'Cuenta Corriente', type: 'checking', balance: 8500, icon: '🏦' },
        { name: 'Ahorros', type: 'savings', balance: 15000, icon: '🐷' },
        { name: 'Tarjeta de Crédito', type: 'credit_card', balance: -2000, icon: '💳', interestRate: 15.99 },
        { name: 'Préstamo Auto', type: 'loan', balance: -15000, icon: '🚗', interestRate: 4.5 },
        { name: 'Hipoteca', type: 'loan', balance: -25000, icon: '🏠', interestRate: 3.5 },
        { name: 'Inversiones', type: 'investment', balance: 12000, icon: '📈' },
    ].map((acc) => storageWrapper.create(COLLECTIONS.ACCOUNTS, acc));

    const checkingAccount = accounts.find((a) => a.type === 'checking');
    const cashAccount = accounts.find((a) => a.type === 'cash');

    /* ── Transacciones (12 meses de datos) ── */
    const now = new Date();
    const currentYear = now.getFullYear();
    const transactions = [];

    // Datos mensuales para generar gráficos tipo WAYLINE
    const monthlyData = [
        { month: 0, incomes: [3800, 500], expenses: [450, 200, 1200, 150, 80, 300, 100] },
        { month: 1, incomes: [3800, 300], expenses: [500, 180, 1200, 200, 120, 250, 80] },
        { month: 2, incomes: [3800, 700], expenses: [420, 220, 1200, 180, 90, 280, 150] },
        { month: 3, incomes: [3800, 400], expenses: [480, 190, 1200, 250, 100, 320, 120] },
        { month: 4, incomes: [3800, 600], expenses: [460, 210, 1200, 160, 110, 290, 90] },
        { month: 5, incomes: [3800, 350], expenses: [440, 230, 1200, 300, 150, 260, 130] },
        { month: 6, incomes: [4000, 500], expenses: [500, 200, 1200, 220, 80, 310, 110] },
        { month: 7, incomes: [4000, 800], expenses: [520, 180, 1200, 280, 140, 270, 100] },
        { month: 8, incomes: [4000, 450], expenses: [470, 250, 1200, 190, 95, 340, 140] },
        { month: 9, incomes: [4000, 600], expenses: [490, 200, 1200, 350, 120, 300, 120] },
        { month: 10, incomes: [4000, 550], expenses: [510, 240, 1200, 200, 100, 280, 90] },
        { month: 11, incomes: [4000, 700], expenses: [530, 190, 1200, 240, 130, 320, 150] },
    ];

    const expenseCategories = [
        'Alimentación', 'Transporte', 'Vivienda', 'Entretenimiento',
        'Salud', 'Compras', 'Servicios',
    ];

    monthlyData.forEach(({ month, incomes, expenses }) => {
        // Ingresos
        incomes.forEach((amount, idx) => {
            transactions.push({
                amount,
                type: 'income',
                date: new Date(currentYear, month, idx === 0 ? 1 : 15).toISOString(),
                categoryId: findCategory(idx === 0 ? 'Salario' : 'Freelance')?.id,
                categoryName: idx === 0 ? 'Salario' : 'Freelance',
                accountId: checkingAccount?.id,
                accountName: 'Cuenta Corriente',
                notes: idx === 0 ? 'Salario mensual' : 'Proyecto freelance',
                merchant: idx === 0 ? 'Empresa XYZ' : 'Cliente independiente',
            });
        });

        // Gastos
        expenses.forEach((amount, idx) => {
            const catName = expenseCategories[idx];
            transactions.push({
                amount: -amount,
                type: 'expense',
                date: new Date(currentYear, month, 5 + idx * 3).toISOString(),
                categoryId: findCategory(catName)?.id,
                categoryName: catName,
                accountId: idx === 2 ? checkingAccount?.id : cashAccount?.id,
                accountName: idx === 2 ? 'Cuenta Corriente' : 'Efectivo',
                notes: `Gasto de ${catName.toLowerCase()}`,
                merchant: `Comercio ${catName}`,
            });
        });
    });

    transactions.forEach((txn) => storageWrapper.create(COLLECTIONS.TRANSACTIONS, txn));

    /* ── Presupuestos ── */
    const budgets = [
        { categoryId: findCategory('Alimentación')?.id, categoryName: 'Alimentación', amount: 500, period: 'monthly' },
        { categoryId: findCategory('Entretenimiento')?.id, categoryName: 'Entretenimiento', amount: 250, period: 'monthly' },
        { categoryId: findCategory('Transporte')?.id, categoryName: 'Transporte', amount: 300, period: 'monthly' },
        { categoryId: findCategory('Compras')?.id, categoryName: 'Compras', amount: 350, period: 'monthly' },
        { categoryId: findCategory('Servicios')?.id, categoryName: 'Servicios', amount: 200, period: 'monthly' },
    ];

    budgets.forEach((budget) => storageWrapper.create(COLLECTIONS.BUDGETS, budget));

    /* ── Preferencias del usuario ── */
    storageWrapper.setSettings(SETTINGS_KEYS.USER_PREFERENCES, {
        currency: 'USD',
        timezone: 'America/Mexico_City',
        monthStartDay: 1,
        userName: 'Leslie Alexander',
    });

    /* ── Configuración de indicadores ── */
    storageWrapper.setSettings(SETTINGS_KEYS.INDICATOR_CONFIG, getDefaultIndicatorConfig());

    storageWrapper.markSeeded();
}

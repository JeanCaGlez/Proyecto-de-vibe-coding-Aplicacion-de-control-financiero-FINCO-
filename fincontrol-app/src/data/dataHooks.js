/**
 * Data Hooks – FinControl
 * ───────────────────────
 * Custom React hooks que encapsulan el acceso a datos
 * a través del storageWrapper. Capa intermedia entre
 * componentes y persistencia.
 */
import { useState, useCallback, useMemo } from 'react';
import { storageWrapper } from './storageWrapper';
import { COLLECTIONS, SETTINGS_KEYS } from './models';
import { INDICATOR_DEFINITIONS, getDefaultIndicatorConfig } from './indicatorsConfig';

/* ── Helper: Force re-render ── */
function useForceUpdate() {
    const [, setTick] = useState(0);
    return useCallback(() => setTick((t) => t + 1), []);
}

/* ── Transactions ── */
export function useTransactions() {
    const refresh = useForceUpdate();

    const transactions = useMemo(() => {
        const all = storageWrapper.getAll(COLLECTIONS.TRANSACTIONS);
        return all.sort((a, b) => new Date(b.date) - new Date(a.date));
        // eslint-disable-next-line
    }, [refresh]);

    const addTransaction = useCallback((data) => {
        const result = storageWrapper.create(COLLECTIONS.TRANSACTIONS, data);
        refresh();
        return result;
    }, [refresh]);

    const updateTransaction = useCallback((id, data) => {
        const result = storageWrapper.update(COLLECTIONS.TRANSACTIONS, id, data);
        refresh();
        return result;
    }, [refresh]);

    const deleteTransaction = useCallback((id) => {
        const result = storageWrapper.delete(COLLECTIONS.TRANSACTIONS, id);
        refresh();
        return result;
    }, [refresh]);

    return { transactions, addTransaction, updateTransaction, deleteTransaction, refresh };
}

/* ── Accounts ── */
export function useAccounts() {
    const refresh = useForceUpdate();

    const accounts = useMemo(() => {
        return storageWrapper.getAll(COLLECTIONS.ACCOUNTS);
        // eslint-disable-next-line
    }, [refresh]);

    const addAccount = useCallback((data) => {
        const result = storageWrapper.create(COLLECTIONS.ACCOUNTS, data);
        refresh();
        return result;
    }, [refresh]);

    const updateAccount = useCallback((id, data) => {
        const result = storageWrapper.update(COLLECTIONS.ACCOUNTS, id, data);
        refresh();
        return result;
    }, [refresh]);

    const deleteAccount = useCallback((id) => {
        const result = storageWrapper.delete(COLLECTIONS.ACCOUNTS, id);
        refresh();
        return result;
    }, [refresh]);

    const totalAssets = useMemo(() => {
        return accounts
            .filter((a) => a.balance > 0)
            .reduce((sum, a) => sum + a.balance, 0);
    }, [accounts]);

    const totalLiabilities = useMemo(() => {
        return accounts
            .filter((a) => a.balance < 0)
            .reduce((sum, a) => sum + Math.abs(a.balance), 0);
    }, [accounts]);

    const netWorth = totalAssets - totalLiabilities;

    return { accounts, addAccount, updateAccount, deleteAccount, totalAssets, totalLiabilities, netWorth, refresh };
}

/* ── Categories ── */
export function useCategories() {
    const refresh = useForceUpdate();

    const categories = useMemo(() => {
        return storageWrapper.getAll(COLLECTIONS.CATEGORIES);
        // eslint-disable-next-line
    }, [refresh]);

    const addCategory = useCallback((data) => {
        const result = storageWrapper.create(COLLECTIONS.CATEGORIES, data);
        refresh();
        return result;
    }, [refresh]);

    const deleteCategory = useCallback((id) => {
        const result = storageWrapper.delete(COLLECTIONS.CATEGORIES, id);
        refresh();
        return result;
    }, [refresh]);

    return { categories, addCategory, deleteCategory, refresh };
}

/* ── Budgets ── */
export function useBudgets() {
    const refresh = useForceUpdate();

    const budgets = useMemo(() => {
        return storageWrapper.getAll(COLLECTIONS.BUDGETS);
        // eslint-disable-next-line
    }, [refresh]);

    const addBudget = useCallback((data) => {
        const result = storageWrapper.create(COLLECTIONS.BUDGETS, data);
        refresh();
        return result;
    }, [refresh]);

    const updateBudget = useCallback((id, data) => {
        const result = storageWrapper.update(COLLECTIONS.BUDGETS, id, data);
        refresh();
        return result;
    }, [refresh]);

    const deleteBudget = useCallback((id) => {
        const result = storageWrapper.delete(COLLECTIONS.BUDGETS, id);
        refresh();
        return result;
    }, [refresh]);

    return { budgets, addBudget, updateBudget, deleteBudget, refresh };
}

/* ── Dashboard Metrics ── */
export function useDashboardMetrics() {
    const { transactions } = useTransactions();
    const { accounts, totalAssets, totalLiabilities, netWorth } = useAccounts();

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    /** Transacciones del mes actual */
    const currentMonthTransactions = useMemo(() => {
        return transactions.filter((t) => {
            const d = new Date(t.date);
            return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        });
    }, [transactions, currentMonth, currentYear]);

    /** Ingreso y gasto mensual actual */
    const monthlyIncome = useMemo(() => {
        return currentMonthTransactions
            .filter((t) => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
    }, [currentMonthTransactions]);

    const monthlyExpense = useMemo(() => {
        return currentMonthTransactions
            .filter((t) => t.type === 'expense')
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    }, [currentMonthTransactions]);

    /** Desglose mensual por 12 meses (Income/Expenses) */
    const monthlyBreakdown = useMemo(() => {
        const months = [];
        for (let i = 0; i < 12; i++) {
            const monthTxns = transactions.filter((t) => {
                const d = new Date(t.date);
                return d.getMonth() === i && d.getFullYear() === currentYear;
            });
            const income = monthTxns
                .filter((t) => t.type === 'income')
                .reduce((s, t) => s + t.amount, 0);
            const expense = monthTxns
                .filter((t) => t.type === 'expense')
                .reduce((s, t) => s + Math.abs(t.amount), 0);
            months.push({ month: i, income, expense });
        }
        return months;
    }, [transactions, currentYear]);

    /** Gasto por categoría (mes actual) */
    const spendingByCategory = useMemo(() => {
        const map = {};
        currentMonthTransactions
            .filter((t) => t.type === 'expense')
            .forEach((t) => {
                const cat = t.categoryName || 'Otros';
                map[cat] = (map[cat] || 0) + Math.abs(t.amount);
            });
        return Object.entries(map)
            .map(([name, amount]) => ({ name, amount }))
            .sort((a, b) => b.amount - a.amount);
    }, [currentMonthTransactions]);

    /** Debts (cuentas con balance negativo) */
    const debts = useMemo(() => {
        return accounts
            .filter((a) => a.balance < 0)
            .map((a) => ({ ...a, amount: Math.abs(a.balance) }));
    }, [accounts]);

    return {
        monthlyIncome,
        monthlyExpense,
        monthlyBreakdown,
        spendingByCategory,
        debts,
        totalAssets,
        totalLiabilities,
        netWorth,
        currentMonthTransactions,
    };
}

/* ── Indicators ── */
export function useIndicators() {
    const refresh = useForceUpdate();
    const { monthlyIncome, monthlyExpense, netWorth } = useDashboardMetrics();
    const { accounts } = useAccounts();
    const { budgets } = useBudgets();
    const { transactions } = useTransactions();

    const config = useMemo(() => {
        const stored = storageWrapper.getSettings(SETTINGS_KEYS.INDICATOR_CONFIG);
        return stored || getDefaultIndicatorConfig();
        // eslint-disable-next-line
    }, [refresh]);

    /** Calcula el valor actual de cada indicador */
    const computedIndicators = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const currentMonthTxns = transactions.filter((t) => {
            const d = new Date(t.date);
            return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
        });

        const totalIncome = currentMonthTxns
            .filter((t) => t.type === 'income')
            .reduce((s, t) => s + t.amount, 0);

        const totalExpense = currentMonthTxns
            .filter((t) => t.type === 'expense')
            .reduce((s, t) => s + Math.abs(t.amount), 0);

        const housingExpense = currentMonthTxns
            .filter((t) => t.type === 'expense' && t.categoryName === 'Vivienda')
            .reduce((s, t) => s + Math.abs(t.amount), 0);

        const debtPayments = accounts
            .filter((a) => a.balance < 0)
            .reduce((s, a) => s + Math.abs(a.balance) * 0.03, 0); // ~3% min payment estimation

        const liquidSavings = accounts
            .filter((a) => a.type === 'savings' || a.type === 'checking')
            .filter((a) => a.balance > 0)
            .reduce((s, a) => s + a.balance, 0);

        const essentialExpense = totalExpense > 0 ? totalExpense * 0.7 : 1; // 70% of spend as essential

        const totalBudget = budgets.reduce((s, b) => s + b.amount, 0);

        // Build spending by category percentages
        const categoryMap = {};
        currentMonthTxns
            .filter((t) => t.type === 'expense')
            .forEach((t) => {
                const cat = t.categoryName || 'Otros';
                categoryMap[cat] = (categoryMap[cat] || 0) + Math.abs(t.amount);
            });
        const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];
        const topCategoryPercent = totalExpense > 0 && topCategory
            ? (topCategory[1] / totalExpense) * 100
            : 0;

        return INDICATOR_DEFINITIONS.map((def) => {
            let value = 0;
            const indicatorConfig = config[def.id] || { visible: true, classification: 'secondary', thresholds: {} };

            switch (def.id) {
                case 'savings_rate':
                    value = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;
                    break;
                case 'debt_to_income':
                    value = totalIncome > 0 ? (debtPayments / totalIncome) * 100 : 0;
                    break;
                case 'emergency_fund':
                    value = essentialExpense > 0 ? liquidSavings / essentialExpense : 0;
                    break;
                case 'housing_ratio':
                    value = totalIncome > 0 ? (housingExpense / totalIncome) * 100 : 0;
                    break;
                case 'net_worth':
                    value = netWorth;
                    break;
                case 'category_spending':
                    value = topCategoryPercent;
                    break;
                case 'net_cash_flow':
                    value = totalIncome - totalExpense;
                    break;
                case 'budget_compliance':
                    value = totalBudget > 0 ? (totalExpense / totalBudget) * 100 : 0;
                    break;
                default:
                    break;
            }

            // Determine status based on thresholds
            const { thresholds } = indicatorConfig;
            let status = 'healthy';
            if (def.higherIsBetter) {
                if (value < thresholds.danger) status = 'danger';
                else if (value < thresholds.warning) status = 'warning';
                else status = 'healthy';
            } else {
                if (value > thresholds.danger) status = 'danger';
                else if (value > thresholds.warning) status = 'warning';
                else status = 'healthy';
            }

            return {
                ...def,
                value,
                status,
                visible: indicatorConfig.visible,
                classification: indicatorConfig.classification,
                thresholds: indicatorConfig.thresholds,
                topCategoryName: def.id === 'category_spending' && topCategory ? topCategory[0] : null,
            };
        });
    }, [transactions, accounts, budgets, config, netWorth, monthlyIncome, monthlyExpense]);

    const updateIndicatorConfig = useCallback((indicatorId, updates) => {
        const current = storageWrapper.getSettings(SETTINGS_KEYS.INDICATOR_CONFIG) || getDefaultIndicatorConfig();
        current[indicatorId] = { ...current[indicatorId], ...updates };
        storageWrapper.setSettings(SETTINGS_KEYS.INDICATOR_CONFIG, current);
        refresh();
    }, [refresh]);

    const resetIndicatorConfig = useCallback(() => {
        storageWrapper.setSettings(SETTINGS_KEYS.INDICATOR_CONFIG, getDefaultIndicatorConfig());
        refresh();
    }, [refresh]);

    const primaryIndicators = computedIndicators.filter((i) => i.classification === 'primary' && i.visible);
    const secondaryIndicators = computedIndicators.filter((i) => i.classification === 'secondary' && i.visible);

    return {
        indicators: computedIndicators,
        primaryIndicators,
        secondaryIndicators,
        updateIndicatorConfig,
        resetIndicatorConfig,
        refresh,
    };
}

/* ── User Preferences ── */
export function useUserPreferences() {
    const refresh = useForceUpdate();

    const preferences = useMemo(() => {
        return storageWrapper.getSettings(SETTINGS_KEYS.USER_PREFERENCES) || {
            currency: 'USD',
            timezone: 'America/Mexico_City',
            monthStartDay: 1,
            userName: 'Usuario',
        };
        // eslint-disable-next-line
    }, [refresh]);

    const updatePreferences = useCallback((updates) => {
        const current = storageWrapper.getSettings(SETTINGS_KEYS.USER_PREFERENCES) || {};
        storageWrapper.setSettings(SETTINGS_KEYS.USER_PREFERENCES, { ...current, ...updates });
        refresh();
    }, [refresh]);

    return { preferences, updatePreferences, refresh };
}

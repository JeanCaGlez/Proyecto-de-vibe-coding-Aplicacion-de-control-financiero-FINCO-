import { useDashboardMetrics } from '../../data/dataHooks';
import DebtOverviewWidget from '../../components/dashboard/DebtOverviewWidget';
import CashflowChart from '../../components/dashboard/CashflowChart';
import SavingsProgressChart from '../../components/dashboard/SavingsProgressChart';
import IncomeExpensesChart from '../../components/dashboard/IncomeExpensesChart';
import SpendingBreakdownChart from '../../components/dashboard/SpendingBreakdownChart';
import './DashboardPage.css';

export default function DashboardPage() {
    const {
        monthlyBreakdown,
        spendingByCategory,
        debts,
        currentMonthTransactions,
    } = useDashboardMetrics();

    return (
        <div className="dashboard">
            {/* Debt Overview */}
            <section className="dashboard__section dashboard__section--full">
                <DebtOverviewWidget debts={debts} />
            </section>

            {/* Cashflow + Savings Progress */}
            <section className="dashboard__grid dashboard__grid--2">
                <CashflowChart monthlyBreakdown={monthlyBreakdown} />
                <SavingsProgressChart monthlyBreakdown={monthlyBreakdown} />
            </section>

            {/* Income vs Expenses + Spending Breakdown */}
            <section className="dashboard__grid dashboard__grid--2-1">
                <IncomeExpensesChart currentMonthTransactions={currentMonthTransactions} />
                <SpendingBreakdownChart spendingByCategory={spendingByCategory} />
            </section>
        </div>
    );
}

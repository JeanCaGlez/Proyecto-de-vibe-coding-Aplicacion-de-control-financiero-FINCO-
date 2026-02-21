import { useState, useMemo } from 'react';
import { useTransactions, useCategories, useAccounts } from '../../data/dataHooks';
import { formatCurrency, formatDate } from '../../data/models';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import TransactionForm from '../../components/transactions/TransactionForm';
import { Plus, Search, Download, Trash2, Filter } from 'lucide-react';
import './TransactionsPage.css';

export default function TransactionsPage() {
    const { transactions, addTransaction, deleteTransaction } = useTransactions();
    const { categories } = useCategories();
    const { accounts } = useAccounts();
    const [showForm, setShowForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');
    const [filterType, setFilterType] = useState('');

    const filtered = useMemo(() => {
        return transactions.filter((t) => {
            const matchesSearch = !searchTerm ||
                t.categoryName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                t.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                t.merchant?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = !filterCategory || t.categoryName === filterCategory;
            const matchesType = !filterType || t.type === filterType;

            return matchesSearch && matchesCategory && matchesType;
        });
    }, [transactions, searchTerm, filterCategory, filterType]);

    function handleAddTransaction(data) {
        addTransaction(data);
        setShowForm(false);
    }

    function handleExportCSV() {
        const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Cuenta', 'Notas'];
        const rows = filtered.map((t) => [
            formatDate(t.date),
            t.type === 'income' ? 'Ingreso' : 'Gasto',
            t.categoryName,
            t.amount,
            t.accountName,
            t.notes || '',
        ]);
        const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `transacciones_${new Date().toISOString().slice(0, 10)}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <div className="transactions-page">
            {/* Header */}
            <div className="transactions-page__header">
                <div>
                    <h1 className="text-2xl font-bold">Transacciones</h1>
                    <p className="text-secondary text-sm mt-1">{filtered.length} transacciones encontradas</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="md" icon={Download} onClick={handleExportCSV}>
                        Exportar CSV
                    </Button>
                    <Button variant="primary" size="md" icon={Plus} onClick={() => setShowForm(true)}>
                        + Gasto
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <Card>
                <div className="transactions-filters">
                    <div className="transactions-filters__search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Buscar por categoría, comercio, notas..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="transactions-filters__selects">
                        <Filter size={16} />
                        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                            <option value="">Todos los tipos</option>
                            <option value="income">Ingresos</option>
                            <option value="expense">Gastos</option>
                        </select>
                        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                            <option value="">Todas las categorías</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.name}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </Card>

            {/* Table */}
            <Card noPadding>
                <div className="transactions-table-wrapper">
                    <table className="transactions-table">
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Descripción</th>
                                <th>Categoría</th>
                                <th>Cuenta</th>
                                <th className="text-right">Monto</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="transactions-table__empty">
                                        No hay transacciones que mostrar.
                                    </td>
                                </tr>
                            ) : (
                                filtered.slice(0, 50).map((txn) => (
                                    <tr key={txn.id} className="transactions-table__row">
                                        <td className="text-sm text-secondary">{formatDate(txn.date)}</td>
                                        <td>
                                            <div className="transactions-table__desc">
                                                <span className="font-medium">{txn.merchant || txn.notes || '—'}</span>
                                                {txn.notes && txn.merchant && (
                                                    <span className="text-xs text-secondary">{txn.notes}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <span className="category-badge" style={{
                                                backgroundColor: categories.find((c) => c.id === txn.categoryId)?.color + '20',
                                                color: categories.find((c) => c.id === txn.categoryId)?.color || 'var(--text-secondary)',
                                            }}>
                                                {txn.categoryName}
                                            </span>
                                        </td>
                                        <td className="text-sm text-secondary">{txn.accountName}</td>
                                        <td className={`text-right font-semibold ${txn.amount >= 0 ? 'text-success' : 'text-danger'}`}>
                                            {txn.amount >= 0 ? '+' : ''}{formatCurrency(txn.amount)}
                                        </td>
                                        <td>
                                            <button
                                                className="transactions-table__delete"
                                                onClick={() => deleteTransaction(txn.id)}
                                                aria-label="Eliminar"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Add Transaction Modal */}
            <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nueva Transacción">
                <TransactionForm
                    categories={categories}
                    accounts={accounts}
                    onSubmit={handleAddTransaction}
                    onCancel={() => setShowForm(false)}
                />
            </Modal>
        </div>
    );
}

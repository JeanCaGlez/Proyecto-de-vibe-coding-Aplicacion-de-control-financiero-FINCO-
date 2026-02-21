import { useState } from 'react';
import { useAccounts } from '../../data/dataHooks';
import { formatCurrency, ACCOUNT_TYPES } from '../../data/models';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { Plus, TrendingUp, TrendingDown, DollarSign, Edit2, Trash2 } from 'lucide-react';
import './WalletsPage.css';

export default function WalletsPage() {
    const { accounts, addAccount, deleteAccount, totalAssets, totalLiabilities, netWorth } = useAccounts();
    const [showForm, setShowForm] = useState(false);
    const [newAccount, setNewAccount] = useState({ name: '', type: 'checking', balance: '', icon: '🏦' });

    function handleAddAccount(e) {
        e.preventDefault();
        if (!newAccount.name || !newAccount.balance) return;
        addAccount({
            ...newAccount,
            balance: Number(newAccount.balance),
        });
        setNewAccount({ name: '', type: 'checking', balance: '', icon: '🏦' });
        setShowForm(false);
    }

    const accountTypeIcons = {
        cash: '💵', checking: '🏦', savings: '🐷',
        credit_card: '💳', loan: '📋', investment: '📈',
    };

    return (
        <div className="wallets-page">
            {/* Header */}
            <div className="wallets-page__header">
                <div>
                    <h1 className="text-2xl font-bold">Mis Cuentas</h1>
                    <p className="text-secondary text-sm mt-1">Gestiona tus cuentas financieras</p>
                </div>
                <Button variant="primary" size="md" icon={Plus} onClick={() => setShowForm(true)}>
                    Nueva Cuenta
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="wallets-summary">
                <div className="wallets-summary__card wallets-summary__card--assets">
                    <div className="wallets-summary__icon">
                        <TrendingUp size={22} />
                    </div>
                    <div>
                        <span className="text-sm text-secondary">Total Activos</span>
                        <span className="text-2xl font-bold text-success">{formatCurrency(totalAssets)}</span>
                    </div>
                </div>
                <div className="wallets-summary__card wallets-summary__card--liabilities">
                    <div className="wallets-summary__icon wallets-summary__icon--danger">
                        <TrendingDown size={22} />
                    </div>
                    <div>
                        <span className="text-sm text-secondary">Total Pasivos</span>
                        <span className="text-2xl font-bold text-danger">{formatCurrency(totalLiabilities)}</span>
                    </div>
                </div>
                <div className="wallets-summary__card wallets-summary__card--net">
                    <div className="wallets-summary__icon wallets-summary__icon--primary">
                        <DollarSign size={22} />
                    </div>
                    <div>
                        <span className="text-sm text-secondary">Patrimonio Neto</span>
                        <span className={`text-2xl font-bold ${netWorth >= 0 ? 'text-success' : 'text-danger'}`}>
                            {formatCurrency(netWorth)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Account Cards */}
            <div className="wallets-grid">
                {accounts.map((account) => (
                    <Card key={account.id} className="wallet-card">
                        <div className="wallet-card__content">
                            <div className="wallet-card__top">
                                <span className="wallet-card__icon">
                                    {accountTypeIcons[account.type] || account.icon || '💰'}
                                </span>
                                <div className="wallet-card__actions">
                                    <button
                                        className="wallet-card__action"
                                        onClick={() => deleteAccount(account.id)}
                                        aria-label="Eliminar"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                            <div className="wallet-card__info">
                                <span className="wallet-card__name">{account.name}</span>
                                <span className="wallet-card__type">
                                    {ACCOUNT_TYPES[account.type.toUpperCase()]?.label || account.type}
                                </span>
                            </div>
                            <span
                                className={`wallet-card__balance ${account.balance >= 0 ? 'text-success' : 'text-danger'}`}
                            >
                                {formatCurrency(account.balance)}
                            </span>
                            {account.interestRate && (
                                <span className="wallet-card__rate">Tasa: {account.interestRate}%</span>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Add Account Modal */}
            <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Nueva Cuenta" size="sm">
                <form className="wallet-form" onSubmit={handleAddAccount}>
                    <div className="form-field">
                        <label className="form-field__label">Nombre</label>
                        <input
                            type="text"
                            placeholder="Ej: Cuenta de Ahorro"
                            value={newAccount.name}
                            onChange={(e) => setNewAccount((prev) => ({ ...prev, name: e.target.value }))}
                            className="form-field__input"
                            required
                        />
                    </div>
                    <div className="form-field">
                        <label className="form-field__label">Tipo de cuenta</label>
                        <select
                            value={newAccount.type}
                            onChange={(e) => setNewAccount((prev) => ({
                                ...prev,
                                type: e.target.value,
                                icon: accountTypeIcons[e.target.value] || '💰',
                            }))}
                            className="form-field__input"
                        >
                            {Object.entries(ACCOUNT_TYPES).map(([key, val]) => (
                                <option key={key} value={val.key}>{val.icon} {val.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-field">
                        <label className="form-field__label">Saldo inicial</label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={newAccount.balance}
                            onChange={(e) => setNewAccount((prev) => ({ ...prev, balance: e.target.value }))}
                            className="form-field__input"
                            required
                        />
                        <span className="text-xs text-secondary">Valores negativos para deudas/créditos</span>
                    </div>
                    <div className="transaction-form__actions">
                        <Button variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Button>
                        <Button variant="primary" type="submit">Crear Cuenta</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

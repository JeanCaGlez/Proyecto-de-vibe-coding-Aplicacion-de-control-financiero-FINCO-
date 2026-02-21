import { useState } from 'react';
import Button from '../ui/Button';
import './TransactionForm.css';

export default function TransactionForm({ categories, accounts, onSubmit, onCancel }) {
    const today = new Date().toISOString().slice(0, 10);

    const [form, setForm] = useState({
        type: 'expense',
        amount: '',
        date: today,
        categoryId: categories[0]?.id || '',
        categoryName: categories[0]?.name || '',
        accountId: accounts[0]?.id || '',
        accountName: accounts[0]?.name || '',
        merchant: '',
        notes: '',
    });

    const [errors, setErrors] = useState({});

    function validate() {
        const newErrors = {};
        if (!form.amount || Number(form.amount) <= 0) {
            newErrors.amount = 'Monto requerido (mayor a 0)';
        }
        if (!form.date) newErrors.date = 'Fecha requerida';
        return newErrors;
    }

    function handleSubmit(e) {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const amount = Number(form.amount);
        const selectedCategory = categories.find((c) => c.id === form.categoryId);
        const selectedAccount = accounts.find((a) => a.id === form.accountId);

        onSubmit({
            ...form,
            amount: form.type === 'expense' ? -Math.abs(amount) : Math.abs(amount),
            categoryName: selectedCategory?.name || form.categoryName,
            accountName: selectedAccount?.name || form.accountName,
        });
    }

    function handleChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    }

    return (
        <form className="transaction-form" onSubmit={handleSubmit}>
            {/* Type Toggle */}
            <div className="transaction-form__type-toggle">
                <button
                    type="button"
                    className={`type-toggle__btn ${form.type === 'expense' ? 'type-toggle__btn--active-expense' : ''}`}
                    onClick={() => handleChange('type', 'expense')}
                >
                    Gasto
                </button>
                <button
                    type="button"
                    className={`type-toggle__btn ${form.type === 'income' ? 'type-toggle__btn--active-income' : ''}`}
                    onClick={() => handleChange('type', 'income')}
                >
                    Ingreso
                </button>
            </div>

            {/* Amount */}
            <div className="form-field">
                <label className="form-field__label">Monto</label>
                <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) => handleChange('amount', e.target.value)}
                    className={`form-field__input form-field__input--lg ${errors.amount ? 'form-field__input--error' : ''}`}
                />
                {errors.amount && <span className="form-field__error">{errors.amount}</span>}
            </div>

            {/* Date */}
            <div className="form-field">
                <label className="form-field__label">Fecha</label>
                <input
                    type="date"
                    value={form.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className={`form-field__input ${errors.date ? 'form-field__input--error' : ''}`}
                />
            </div>

            {/* Category */}
            <div className="form-field">
                <label className="form-field__label">Categoría</label>
                <select
                    value={form.categoryId}
                    onChange={(e) => handleChange('categoryId', e.target.value)}
                    className="form-field__input"
                >
                    {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                    ))}
                </select>
            </div>

            {/* Account */}
            <div className="form-field">
                <label className="form-field__label">Cuenta</label>
                <select
                    value={form.accountId}
                    onChange={(e) => handleChange('accountId', e.target.value)}
                    className="form-field__input"
                >
                    {accounts.map((a) => (
                        <option key={a.id} value={a.id}>{a.icon} {a.name}</option>
                    ))}
                </select>
            </div>

            {/* Merchant */}
            <div className="form-field">
                <label className="form-field__label">Comercio</label>
                <input
                    type="text"
                    placeholder="Ej: Supermercado, Farmacia..."
                    value={form.merchant}
                    onChange={(e) => handleChange('merchant', e.target.value)}
                    className="form-field__input"
                />
            </div>

            {/* Notes */}
            <div className="form-field">
                <label className="form-field__label">Notas</label>
                <textarea
                    placeholder="Notas adicionales..."
                    value={form.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    className="form-field__input form-field__textarea"
                    rows={2}
                />
            </div>

            {/* Actions */}
            <div className="transaction-form__actions">
                <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
                <Button variant="primary" type="submit">Guardar Transacción</Button>
            </div>
        </form>
    );
}

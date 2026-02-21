import { useState } from 'react';
import { useUserPreferences, useCategories, useBudgets } from '../../data/dataHooks';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Save, Plus, Trash2, DollarSign } from 'lucide-react';
import './SettingsPage.css';

export default function SettingsPage() {
    const { preferences, updatePreferences } = useUserPreferences();
    const { categories, addCategory, deleteCategory } = useCategories();
    const { budgets, addBudget, updateBudget, deleteBudget } = useBudgets();
    const [newCategory, setNewCategory] = useState({ name: '', color: '#6366F1', icon: '📌' });
    const [newBudget, setNewBudget] = useState({ categoryName: '', amount: '' });
    const [localPrefs, setLocalPrefs] = useState(preferences);

    function handleSavePrefs(e) {
        e.preventDefault();
        updatePreferences(localPrefs);
    }

    function handleAddCategory(e) {
        e.preventDefault();
        if (!newCategory.name.trim()) return;
        addCategory(newCategory);
        setNewCategory({ name: '', color: '#6366F1', icon: '📌' });
    }

    function handleAddBudget(e) {
        e.preventDefault();
        if (!newBudget.categoryName || !newBudget.amount) return;
        const category = categories.find((c) => c.name === newBudget.categoryName);
        addBudget({
            categoryId: category?.id,
            categoryName: newBudget.categoryName,
            amount: Number(newBudget.amount),
            period: 'monthly',
        });
        setNewBudget({ categoryName: '', amount: '' });
    }

    return (
        <div className="settings-page">
            <h1 className="text-2xl font-bold mb-6">Configuración</h1>

            <div className="settings-grid">
                {/* User Preferences */}
                <Card title="Preferencias" className="settings-card">
                    <form className="settings-form" onSubmit={handleSavePrefs}>
                        <div className="form-field">
                            <label className="form-field__label">Nombre</label>
                            <input
                                type="text"
                                value={localPrefs.userName || ''}
                                onChange={(e) => setLocalPrefs((p) => ({ ...p, userName: e.target.value }))}
                                className="form-field__input"
                            />
                        </div>
                        <div className="form-field">
                            <label className="form-field__label">Moneda</label>
                            <select
                                value={localPrefs.currency}
                                onChange={(e) => setLocalPrefs((p) => ({ ...p, currency: e.target.value }))}
                                className="form-field__input"
                            >
                                <option value="USD">USD - Dólar</option>
                                <option value="MXN">MXN - Peso Mexicano</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="COP">COP - Peso Colombiano</option>
                            </select>
                        </div>
                        <div className="form-field">
                            <label className="form-field__label">Inicio de mes (día)</label>
                            <input
                                type="number"
                                min="1"
                                max="28"
                                value={localPrefs.monthStartDay || 1}
                                onChange={(e) => setLocalPrefs((p) => ({ ...p, monthStartDay: Number(e.target.value) }))}
                                className="form-field__input"
                            />
                        </div>
                        <Button variant="primary" type="submit" icon={Save}>Guardar</Button>
                    </form>
                </Card>

                {/* Category Management */}
                <Card title="Categorías" subtitle="Agrega o elimina categorías" className="settings-card">
                    <div className="settings-categories">
                        {categories.map((cat) => (
                            <div key={cat.id} className="settings-category-item">
                                <div className="settings-category-item__info">
                                    <span
                                        className="settings-category-dot"
                                        style={{ backgroundColor: cat.color }}
                                    />
                                    <span>{cat.icon} {cat.name}</span>
                                </div>
                                <button
                                    className="settings-category-item__delete"
                                    onClick={() => deleteCategory(cat.id)}
                                    aria-label={`Eliminar ${cat.name}`}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <form className="settings-add-form" onSubmit={handleAddCategory}>
                        <input
                            type="text"
                            placeholder="Nueva categoría..."
                            value={newCategory.name}
                            onChange={(e) => setNewCategory((p) => ({ ...p, name: e.target.value }))}
                            className="form-field__input"
                        />
                        <input
                            type="color"
                            value={newCategory.color}
                            onChange={(e) => setNewCategory((p) => ({ ...p, color: e.target.value }))}
                            className="settings-color-picker"
                        />
                        <Button variant="primary" size="sm" type="submit" icon={Plus}>Agregar</Button>
                    </form>
                </Card>

                {/* Budget Management */}
                <Card title="Presupuestos" subtitle="Define límites por categoría" className="settings-card">
                    <div className="settings-budgets">
                        {budgets.map((budget) => (
                            <div key={budget.id} className="settings-budget-item">
                                <div className="settings-budget-item__info">
                                    <DollarSign size={14} />
                                    <span className="font-medium">{budget.categoryName}</span>
                                </div>
                                <div className="settings-budget-item__right">
                                    <input
                                        type="number"
                                        value={budget.amount}
                                        onChange={(e) => updateBudget(budget.id, { amount: Number(e.target.value) })}
                                        className="form-field__input settings-budget-input"
                                    />
                                    <span className="text-xs text-secondary">/mes</span>
                                    <button
                                        className="settings-category-item__delete"
                                        onClick={() => deleteBudget(budget.id)}
                                        aria-label="Eliminar"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <form className="settings-add-form" onSubmit={handleAddBudget}>
                        <select
                            value={newBudget.categoryName}
                            onChange={(e) => setNewBudget((p) => ({ ...p, categoryName: e.target.value }))}
                            className="form-field__input"
                        >
                            <option value="">Seleccionar categoría...</option>
                            {categories
                                .filter((c) => !budgets.find((b) => b.categoryName === c.name))
                                .map((c) => (
                                    <option key={c.id} value={c.name}>{c.name}</option>
                                ))}
                        </select>
                        <input
                            type="number"
                            placeholder="Monto"
                            value={newBudget.amount}
                            onChange={(e) => setNewBudget((p) => ({ ...p, amount: e.target.value }))}
                            className="form-field__input"
                            style={{ maxWidth: '100px' }}
                        />
                        <Button variant="primary" size="sm" type="submit" icon={Plus}>Agregar</Button>
                    </form>
                </Card>
            </div>
        </div>
    );
}

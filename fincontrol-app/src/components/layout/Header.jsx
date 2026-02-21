import { Search, Moon, Bell, ChevronDown } from 'lucide-react';
import { useUserPreferences } from '../../data/dataHooks';
import './Header.css';

export default function Header() {
    const { preferences } = useUserPreferences();

    return (
        <header className="header">
            {/* Search */}
            <div className="header__search">
                <Search size={18} className="header__search-icon" />
                <input
                    type="text"
                    placeholder="Buscar transacciones, cuentas..."
                    className="header__search-input"
                />
            </div>

            {/* Actions */}
            <div className="header__actions">
                <button className="header__icon-btn" aria-label="Modo oscuro">
                    <Moon size={20} />
                </button>
                <button className="header__icon-btn header__icon-btn--badge" aria-label="Notificaciones">
                    <Bell size={20} />
                    <span className="header__badge">3</span>
                </button>
                <div className="header__profile">
                    <div className="header__avatar">
                        {preferences.userName?.charAt(0) || 'U'}
                    </div>
                    <span className="header__username">{preferences.userName}</span>
                    <ChevronDown size={16} />
                </div>
            </div>
        </header>
    );
}

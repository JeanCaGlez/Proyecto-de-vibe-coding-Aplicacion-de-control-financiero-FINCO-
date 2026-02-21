import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, MessageSquare, Wallet, ArrowLeftRight,
    Users, BarChart3, Settings, ChevronLeft, ChevronRight, Activity,
} from 'lucide-react';
import './Sidebar.css';

const NAV_ITEMS = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/messages', label: 'Mensajes', icon: MessageSquare },
    { path: '/wallets', label: 'Mis Cuentas', icon: Wallet },
    { path: '/transactions', label: 'Transacciones', icon: ArrowLeftRight },
    { path: '/recipients', label: 'Destinatarios', icon: Users },
    { path: '/indicators', label: 'Indicadores', icon: Activity },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/settings', label: 'Configuración', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
    const location = useLocation();

    return (
        <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
            {/* Logo */}
            <div className="sidebar__logo">
                <div className="sidebar__logo-icon">
                    <BarChart3 size={24} strokeWidth={2.5} />
                </div>
                {!collapsed && <span className="sidebar__logo-text">FinControl</span>}
                <button
                    className="sidebar__toggle"
                    onClick={onToggle}
                    aria-label={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="sidebar__nav">
                {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
                    const isActive =
                        path === '/'
                            ? location.pathname === '/'
                            : location.pathname.startsWith(path);

                    return (
                        <NavLink
                            key={path}
                            to={path}
                            className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                            title={collapsed ? label : undefined}
                        >
                            <Icon size={20} />
                            {!collapsed && <span>{label}</span>}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="sidebar__footer">
                <NavLink to="/help" className="sidebar__link" title={collapsed ? 'Ayuda' : undefined}>
                    <MessageSquare size={20} />
                    {!collapsed && <span>Obtener Ayuda</span>}
                </NavLink>
            </div>
        </aside>
    );
}

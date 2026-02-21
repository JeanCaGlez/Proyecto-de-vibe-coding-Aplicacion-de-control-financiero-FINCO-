import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import WalletsPage from './pages/WalletsPage';
import IndicatorsPage from './pages/IndicatorsPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/wallets" element={<WalletsPage />} />
        <Route path="/indicators" element={<IndicatorsPage />} />
        <Route path="/analytics" element={<DashboardPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        {/* Placeholder routes */}
        <Route path="/messages" element={<PlaceholderPage title="Mensajes" />} />
        <Route path="/recipients" element={<PlaceholderPage title="Destinatarios" />} />
        <Route path="/help" element={<PlaceholderPage title="Ayuda" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div style={{ padding: 'var(--space-6)' }}>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-secondary mt-2">Esta sección estará disponible próximamente.</p>
    </div>
  );
}

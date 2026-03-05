import { useState } from 'react';
import { toast } from 'react-toastify';
import LoginPage from '../features/auth/pages/LoginPage';
import { Dashboard } from './components/Dashboard';
import { NewClient } from './components/NewClient';
import { ViabilityAnalysis } from './components/ViabilityAnalysis';
import { ClientRecord } from './components/ClientRecord';
import { DocumentReview } from './components/DocumentReview';
import { BankSelection } from './components/BankSelection';
import { ApplicationGeneration } from './components/ApplicationGeneration';
import { useClientStore, ClientData } from '../store/clientStore';
import { useAuthStore } from '../store/authStore';
import { Button, Badge } from 'react-bootstrap';

type Screen =
  | 'dashboard'
  | 'new-client'
  | 'viability-analysis'
  | 'client-record'
  | 'document-review'
  | 'bank-selection'
  | 'application-generation';

const ROLE_LABELS: Record<string, { label: string; bg: string }> = {
  ADMINISTRATOR: { label: 'Administrador', bg: 'danger'  },
  BROKER:        { label: 'Broker',        bg: 'primary' },
  CLIENT:        { label: 'Cliente',       bg: 'success' },
};

export default function App() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const { currentClientData, setCurrentClientData, setSelectedClientId, addClient, reset } = useClientStore();

  // Si no está autenticado muestra el login
  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const handleNewClient = () => {
    reset();
    setCurrentScreen('new-client');
  };

  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    setCurrentScreen('viability-analysis');
  };

  const handleNewClientSubmit = (data: ClientData) => {
    setCurrentClientData(data);
    setCurrentScreen('viability-analysis');
  };

  const handleCompleteApplication = () => {
    if (currentClientData) {
      addClient({
        id: Date.now().toString(),
        name: currentClientData.name,
        amount: parseFloat(currentClientData.amount),
        status: 'listo',
        date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }),
      });
      toast.success(`Expediente de ${currentClientData.name} enviado al banco`);
    }
    setCurrentScreen('dashboard');
    reset();
  };

  const demoClientData: ClientData = currentClientData ?? {
    name: 'Juan Pérez García',
    amount: '2500000',
    occupation: 'asalariado',
    incomeLevel: '30000-50000',
    incomeProof: 'nomina',
  };

  const roleInfo = user ? ROLE_LABELS[user.userType] ?? { label: user.userType, bg: 'secondary' } : null;

  return (
    <>
      {/* Barra de usuario (visible en todas las pantallas) */}
      <div
        className="d-flex align-items-center justify-content-end gap-3 px-4 py-2 bg-white border-bottom"
        style={{ zIndex: 100, position: 'relative' }}
      >
        {roleInfo && <Badge bg={roleInfo.bg} className="fw-normal">{roleInfo.label}</Badge>}
        <span className="text-muted small">{user?.email}</span>
        <Button variant="outline-secondary" size="sm" onClick={logout}>
          <i className="bi bi-box-arrow-right me-1" />Cerrar sesión
        </Button>
      </div>

      {currentScreen === 'dashboard' && (
        <Dashboard onNewClient={handleNewClient} onSelectClient={handleSelectClient} />
      )}
      {currentScreen === 'new-client' && (
        <NewClient onBack={() => setCurrentScreen('dashboard')} onNext={handleNewClientSubmit} />
      )}
      {currentScreen === 'viability-analysis' && (
        <ViabilityAnalysis
          clientData={demoClientData}
          onBack={() => setCurrentScreen('new-client')}
          onNext={() => setCurrentScreen('client-record')}
        />
      )}
      {currentScreen === 'client-record' && (
        <ClientRecord
          onBack={() => setCurrentScreen('viability-analysis')}
          onNext={() => setCurrentScreen('document-review')}
        />
      )}
      {currentScreen === 'document-review' && (
        <DocumentReview
          onBack={() => setCurrentScreen('client-record')}
          onNext={() => setCurrentScreen('bank-selection')}
        />
      )}
      {currentScreen === 'bank-selection' && (
        <BankSelection
          onBack={() => setCurrentScreen('document-review')}
          onNext={() => setCurrentScreen('application-generation')}
        />
      )}
      {currentScreen === 'application-generation' && (
        <ApplicationGeneration
          onBack={() => setCurrentScreen('bank-selection')}
          onComplete={handleCompleteApplication}
        />
      )}
    </>
  );
}

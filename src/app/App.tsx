import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { NewClient, ClientData } from './components/NewClient';
import { ViabilityAnalysis } from './components/ViabilityAnalysis';
import { ClientRecord } from './components/ClientRecord';
import { DocumentReview } from './components/DocumentReview';
import { BankSelection } from './components/BankSelection';
import { ApplicationGeneration } from './components/ApplicationGeneration';

type Screen = 
  | 'dashboard' 
  | 'new-client' 
  | 'viability-analysis' 
  | 'client-record' 
  | 'document-review' 
  | 'bank-selection' 
  | 'application-generation';

interface Client {
  id: string;
  name: string;
  amount: number;
  status: 'nuevo' | 'analisis' | 'incompleto' | 'listo';
  date: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [currentClientData, setCurrentClientData] = useState<ClientData | null>(null);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  
  // Mock data for clients - in production this would come from a database
  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'María González López',
      amount: 3500000,
      status: 'listo',
      date: '15 Ene 2026'
    },
    {
      id: '2',
      name: 'Carlos Rodríguez Martínez',
      amount: 2000000,
      status: 'analisis',
      date: '20 Ene 2026'
    },
    {
      id: '3',
      name: 'Ana Hernández Sánchez',
      amount: 1800000,
      status: 'incompleto',
      date: '22 Ene 2026'
    },
    {
      id: '4',
      name: 'Roberto Pérez García',
      amount: 4200000,
      status: 'nuevo',
      date: '25 Ene 2026'
    }
  ]);
  
  const handleNewClient = () => {
    setCurrentScreen('new-client');
    setCurrentClientData(null);
    setSelectedClientId(null);
  };
  
  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    // In production, load client data here
    setCurrentScreen('viability-analysis');
  };
  
  const handleNewClientSubmit = (data: ClientData) => {
    setCurrentClientData(data);
    setCurrentScreen('viability-analysis');
  };
  
  const handleCompleteApplication = () => {
    // Add new client to list
    if (currentClientData) {
      const newClient: Client = {
        id: Date.now().toString(),
        name: currentClientData.name,
        amount: parseFloat(currentClientData.amount),
        status: 'listo',
        date: new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })
      };
      setClients(prev => [newClient, ...prev]);
    }
    
    // Return to dashboard
    setCurrentScreen('dashboard');
    setCurrentClientData(null);
    setSelectedClientId(null);
  };
  
  // Default client data for demo purposes
  const demoClientData: ClientData = currentClientData || {
    name: 'Juan Pérez García',
    amount: '2500000',
    occupation: 'asalariado',
    incomeLevel: '30000-50000',
    incomeProof: 'nomina'
  };
  
  return (
    <>
      {currentScreen === 'dashboard' && (
        <Dashboard
          clients={clients}
          onNewClient={handleNewClient}
          onSelectClient={handleSelectClient}
        />
      )}
      
      {currentScreen === 'new-client' && (
        <NewClient
          onBack={() => setCurrentScreen('dashboard')}
          onNext={handleNewClientSubmit}
        />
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

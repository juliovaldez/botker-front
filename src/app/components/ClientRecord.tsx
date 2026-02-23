import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Tabs } from './ui/Tabs';
import { ProgressBar } from './ui/ProgressBar';

interface ClientRecordProps {
  onBack: () => void;
  onNext: () => void;
}

export function ClientRecord({ onBack, onNext }: ClientRecordProps) {
  const [activeTab, setActiveTab] = useState('personal');
  const [personalData, setPersonalData] = useState({
    rfc: '',
    curp: '',
    birthdate: '',
    phone: '',
    email: '',
    maritalStatus: ''
  });
  
  const [laboralData, setLaboralData] = useState({
    company: '',
    position: '',
    seniority: '',
    monthlyIncome: '',
    employmentType: ''
  });
  
  const [financialData, setFinancialData] = useState({
    bankAccount: '',
    bank: '',
    hasDebts: '',
    monthlyDebts: '',
    hasSavings: ''
  });
  
  const maritalStatusOptions = [
    { value: 'soltero', label: 'Soltero(a)' },
    { value: 'casado', label: 'Casado(a)' },
    { value: 'union-libre', label: 'Unión libre' },
    { value: 'divorciado', label: 'Divorciado(a)' },
    { value: 'viudo', label: 'Viudo(a)' }
  ];
  
  const employmentTypeOptions = [
    { value: 'planta', label: 'Planta / Base' },
    { value: 'contrato', label: 'Por contrato' },
    { value: 'temporal', label: 'Temporal' },
    { value: 'independiente', label: 'Independiente' }
  ];
  
  const bankOptions = [
    { value: 'bbva', label: 'BBVA' },
    { value: 'santander', label: 'Santander' },
    { value: 'banamex', label: 'Citibanamex' },
    { value: 'banorte', label: 'Banorte' },
    { value: 'scotiabank', label: 'Scotiabank' },
    { value: 'hsbc', label: 'HSBC' }
  ];
  
  const calculateProgress = () => {
    let completed = 0;
    const total = 3;
    
    const personalFields = Object.values(personalData);
    if (personalFields.filter(v => v).length >= 4) completed++;
    
    const laboralFields = Object.values(laboralData);
    if (laboralFields.filter(v => v).length >= 3) completed++;
    
    const financialFields = Object.values(financialData);
    if (financialFields.filter(v => v).length >= 3) completed++;
    
    return { current: completed, total };
  };
  
  const progress = calculateProgress();
  
  const tabs = [
    {
      id: 'personal',
      label: 'Datos Personales',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-gray-600">
            Información personal del cliente. Esta información se utilizará para todos los bancos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="RFC"
              value={personalData.rfc}
              onChange={(e) => setPersonalData({ ...personalData, rfc: e.target.value.toUpperCase() })}
              placeholder="XAXX010101000"
              maxLength={13}
              helperText="13 caracteres con homoclave"
            />
            <Input
              label="CURP"
              value={personalData.curp}
              onChange={(e) => setPersonalData({ ...personalData, curp: e.target.value.toUpperCase() })}
              placeholder="XAXX010101HDFXXX00"
              maxLength={18}
              helperText="18 caracteres"
            />
            <Input
              label="Fecha de nacimiento"
              type="date"
              value={personalData.birthdate}
              onChange={(e) => setPersonalData({ ...personalData, birthdate: e.target.value })}
            />
            <Input
              label="Teléfono"
              type="tel"
              value={personalData.phone}
              onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
              placeholder="5512345678"
              helperText="10 dígitos"
            />
            <Input
              label="Correo electrónico"
              type="email"
              value={personalData.email}
              onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
              placeholder="correo@ejemplo.com"
            />
            <Select
              label="Estado civil"
              value={personalData.maritalStatus}
              onChange={(e) => setPersonalData({ ...personalData, maritalStatus: e.target.value })}
              options={maritalStatusOptions}
            />
          </div>
        </div>
      )
    },
    {
      id: 'laboral',
      label: 'Datos Laborales',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-gray-600">
            Información laboral y de ingresos del cliente.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Empresa / Razón social"
              value={laboralData.company}
              onChange={(e) => setLaboralData({ ...laboralData, company: e.target.value })}
              placeholder="Nombre de la empresa"
              className="md:col-span-2"
            />
            <Input
              label="Puesto / Cargo"
              value={laboralData.position}
              onChange={(e) => setLaboralData({ ...laboralData, position: e.target.value })}
              placeholder="Gerente, Analista, etc."
            />
            <Input
              label="Antigüedad (años)"
              type="number"
              value={laboralData.seniority}
              onChange={(e) => setLaboralData({ ...laboralData, seniority: e.target.value })}
              placeholder="3"
              helperText="Años en la empresa actual"
            />
            <Input
              label="Ingreso mensual neto"
              type="number"
              value={laboralData.monthlyIncome}
              onChange={(e) => setLaboralData({ ...laboralData, monthlyIncome: e.target.value })}
              placeholder="35000"
              helperText="Ingreso neto después de deducciones"
            />
            <Select
              label="Tipo de contratación"
              value={laboralData.employmentType}
              onChange={(e) => setLaboralData({ ...laboralData, employmentType: e.target.value })}
              options={employmentTypeOptions}
            />
          </div>
        </div>
      )
    },
    {
      id: 'financial',
      label: 'Datos Financieros',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-gray-600">
            Información bancaria y situación financiera del cliente.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Banco principal"
              value={financialData.bank}
              onChange={(e) => setFinancialData({ ...financialData, bank: e.target.value })}
              options={bankOptions}
              helperText="Banco donde recibe nómina o ingresos"
            />
            <Input
              label="Número de cuenta"
              value={financialData.bankAccount}
              onChange={(e) => setFinancialData({ ...financialData, bankAccount: e.target.value })}
              placeholder="0123456789"
              helperText="Últimos 10 dígitos"
            />
            <Select
              label="¿Tiene deudas actuales?"
              value={financialData.hasDebts}
              onChange={(e) => setFinancialData({ ...financialData, hasDebts: e.target.value })}
              options={[
                { value: 'si', label: 'Sí' },
                { value: 'no', label: 'No' }
              ]}
            />
            {financialData.hasDebts === 'si' && (
              <Input
                label="Pago mensual de deudas"
                type="number"
                value={financialData.monthlyDebts}
                onChange={(e) => setFinancialData({ ...financialData, monthlyDebts: e.target.value })}
                placeholder="5000"
                helperText="Suma de todos los pagos mensuales"
              />
            )}
            <Select
              label="¿Cuenta con ahorros?"
              value={financialData.hasSavings}
              onChange={(e) => setFinancialData({ ...financialData, hasSavings: e.target.value })}
              options={[
                { value: 'si', label: 'Sí' },
                { value: 'no', label: 'No' }
              ]}
              helperText="Para enganche o gastos iniciales"
            />
          </div>
        </div>
      )
    }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">Integración de Expediente</h1>
              <p className="mt-1 text-sm text-gray-600">
                Captura la información una sola vez - se reutilizará para todos los bancos
              </p>
            </div>
          </div>
          <div className="mt-6">
            <ProgressBar 
              current={progress.current} 
              total={progress.total} 
              label="Progreso del expediente"
            />
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Card>
          <CardContent className="p-0">
            <Tabs 
              tabs={tabs} 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
            />
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="secondary" onClick={onBack}>
              Regresar
            </Button>
            <Button variant="primary" onClick={onNext}>
              Continuar a documentos
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

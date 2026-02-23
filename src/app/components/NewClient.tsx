import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';

interface NewClientProps {
  onBack: () => void;
  onNext: (data: ClientData) => void;
}

export interface ClientData {
  name: string;
  amount: string;
  occupation: string;
  incomeLevel: string;
  incomeProof: string;
}

export function NewClient({ onBack, onNext }: NewClientProps) {
  const [formData, setFormData] = useState<ClientData>({
    name: '',
    amount: '',
    occupation: '',
    incomeLevel: '',
    incomeProof: ''
  });
  
  const [errors, setErrors] = useState<Partial<ClientData>>({});
  const [autoSaved, setAutoSaved] = useState(false);
  
  // Auto-save simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.name || formData.amount) {
        setAutoSaved(true);
        setTimeout(() => setAutoSaved(false), 2000);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [formData]);
  
  const handleChange = (field: keyof ClientData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error on change
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };
  
  const validate = () => {
    const newErrors: Partial<ClientData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del cliente es obligatorio';
    }
    
    if (!formData.amount) {
      newErrors.amount = 'El monto de crédito es obligatorio';
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'El monto debe ser mayor a 0';
    }
    
    if (!formData.occupation) {
      newErrors.occupation = 'La actividad laboral es obligatoria';
    }
    
    if (!formData.incomeLevel) {
      newErrors.incomeLevel = 'El nivel de ingresos es obligatorio';
    }
    
    if (!formData.incomeProof) {
      newErrors.incomeProof = 'La forma de comprobación es obligatoria';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext(formData);
    }
  };
  
  const occupationOptions = [
    { value: 'asalariado', label: 'Asalariado' },
    { value: 'independiente', label: 'Independiente / Honorarios' },
    { value: 'empresario', label: 'Empresario' },
    { value: 'comerciante', label: 'Comerciante' }
  ];
  
  const incomeLevelOptions = [
    { value: '0-15000', label: 'Menos de $15,000' },
    { value: '15000-30000', label: '$15,000 - $30,000' },
    { value: '30000-50000', label: '$30,000 - $50,000' },
    { value: '50000-100000', label: '$50,000 - $100,000' },
    { value: '100000+', label: 'Más de $100,000' }
  ];
  
  const incomeProofOptions = [
    { value: 'nomina', label: 'Nómina' },
    { value: 'estados-cuenta', label: 'Estados de cuenta bancarios' },
    { value: 'declaraciones', label: 'Declaraciones fiscales' },
    { value: 'ingresos-mixtos', label: 'Ingresos mixtos' }
  ];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Nuevo Cliente</h1>
              <p className="mt-1 text-sm text-gray-600">Información básica</p>
            </div>
            {autoSaved && (
              <div className="ml-auto flex items-center gap-2 text-sm text-green-600">
                <Save className="w-4 h-4" />
                Guardado automáticamente
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-gray-900">Datos del cliente</h2>
              <p className="text-sm text-gray-600 mt-1">
                Completa la información básica del cliente. Los campos marcados con * son obligatorios.
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <Input
                label="Nombre del cliente"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                error={errors.name}
                placeholder="Ej: Juan Pérez García"
                required
              />
              
              <Input
                label="Monto de crédito solicitado"
                type="number"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                error={errors.amount}
                placeholder="Ej: 2500000"
                helperText="Monto en pesos mexicanos (MXN)"
                required
              />
              
              <Select
                label="Actividad laboral / Giro"
                value={formData.occupation}
                onChange={(e) => handleChange('occupation', e.target.value)}
                options={occupationOptions}
                error={errors.occupation}
                helperText="Selecciona la principal fuente de ingresos"
                required
              />
              
              <Select
                label="Nivel de ingresos mensuales"
                value={formData.incomeLevel}
                onChange={(e) => handleChange('incomeLevel', e.target.value)}
                options={incomeLevelOptions}
                error={errors.incomeLevel}
                required
              />
              
              <Select
                label="Forma de comprobación de ingresos"
                value={formData.incomeProof}
                onChange={(e) => handleChange('incomeProof', e.target.value)}
                options={incomeProofOptions}
                error={errors.incomeProof}
                helperText="Indica cómo el cliente comprueba sus ingresos"
                required
              />
            </CardContent>
            
            <CardFooter className="flex justify-between">
              <Button variant="secondary" onClick={onBack} type="button">
                Cancelar
              </Button>
              <Button variant="primary" type="submit">
                Continuar a análisis de viabilidad
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>
  );
}

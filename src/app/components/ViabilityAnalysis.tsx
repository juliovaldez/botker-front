import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, FileText } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';
import { Badge } from './ui/Badge';
import { ClientData } from './NewClient';

interface ViabilityAnalysisProps {
  clientData: ClientData;
  onBack: () => void;
  onNext: () => void;
}

export function ViabilityAnalysis({ clientData, onBack, onNext }: ViabilityAnalysisProps) {
  const [viability, setViability] = useState<'viable' | 'conObservaciones' | 'noViable'>('viable');
  const [comments, setComments] = useState('');
  
  // Simple viability calculation based on income level and amount
  const calculateViability = (): 'viable' | 'conObservaciones' | 'noViable' => {
    const amount = parseFloat(clientData.amount);
    const incomeRange = clientData.incomeLevel;
    
    if (incomeRange === '100000+' && amount <= 5000000) return 'viable';
    if (incomeRange === '50000-100000' && amount <= 3000000) return 'viable';
    if (incomeRange === '30000-50000' && amount <= 2000000) return 'conObservaciones';
    if (incomeRange === '15000-30000' && amount <= 1000000) return 'conObservaciones';
    
    return 'noViable';
  };
  
  React.useEffect(() => {
    setViability(calculateViability());
  }, []);
  
  const viabilityInfo = {
    viable: {
      icon: CheckCircle2,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      title: 'Perfil Viable',
      description: 'El perfil del cliente cumple con los criterios básicos para solicitar el crédito hipotecario.'
    },
    conObservaciones: {
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      title: 'Viable con Observaciones',
      description: 'El perfil es viable pero requiere análisis adicional o documentación complementaria.'
    },
    noViable: {
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      title: 'Perfil No Viable',
      description: 'El perfil del cliente no cumple con los criterios básicos. Se recomienda revisar las condiciones.'
    }
  };
  
  const info = viabilityInfo[viability];
  const Icon = info.icon;
  
  const formatAmount = (amount: string) => {
    return `$${parseFloat(amount).toLocaleString('es-MX')}`;
  };
  
  const getIncomeLevelLabel = (level: string) => {
    const labels: Record<string, string> = {
      '0-15000': 'Menos de $15,000',
      '15000-30000': '$15,000 - $30,000',
      '30000-50000': '$30,000 - $50,000',
      '50000-100000': '$50,000 - $100,000',
      '100000+': 'Más de $100,000'
    };
    return labels[level] || level;
  };
  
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
              <h1 className="text-2xl font-semibold text-gray-900">Análisis Preliminar de Viabilidad</h1>
              <p className="mt-1 text-sm text-gray-600">{clientData.name}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* Summary Card */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Resumen de información capturada</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-gray-600">Cliente</p>
                <p className="text-base text-gray-900 mt-1">{clientData.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Monto solicitado</p>
                <p className="text-base text-gray-900 mt-1">{formatAmount(clientData.amount)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Actividad laboral</p>
                <p className="text-base text-gray-900 mt-1 capitalize">{clientData.occupation}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Nivel de ingresos</p>
                <p className="text-base text-gray-900 mt-1">{getIncomeLevelLabel(clientData.incomeLevel)}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-gray-600">Comprobación de ingresos</p>
                <p className="text-base text-gray-900 mt-1 capitalize">{clientData.incomeProof.replace('-', ' ')}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Viability Indicator */}
        <Card className={`border-2 ${info.borderColor} ${info.bgColor}`}>
          <CardContent className="py-8">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-full ${info.bgColor} border ${info.borderColor}`}>
                <Icon className={`w-8 h-8 ${info.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold text-gray-900">{info.title}</h3>
                  <Badge variant={viability}>
                    {viability === 'viable' ? 'Viable' : viability === 'conObservaciones' ? 'Con observaciones' : 'No viable'}
                  </Badge>
                </div>
                <p className="mt-2 text-gray-700">{info.description}</p>
                
                {viability === 'conObservaciones' && (
                  <div className="mt-4 p-4 bg-white rounded-lg border border-yellow-200">
                    <p className="text-sm font-medium text-gray-900 mb-2">Puntos a revisar:</p>
                    <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                      <li>Verificar capacidad de pago vs monto solicitado</li>
                      <li>Solicitar documentación adicional de ingresos</li>
                      <li>Evaluar historial crediticio</li>
                    </ul>
                  </div>
                )}
                
                {viability === 'noViable' && (
                  <div className="mt-4 p-4 bg-white rounded-lg border border-red-200">
                    <p className="text-sm font-medium text-gray-900 mb-2">Recomendaciones:</p>
                    <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                      <li>Reducir el monto del crédito solicitado</li>
                      <li>Evaluar opciones de co-acreditado</li>
                      <li>Fortalecer el perfil financiero antes de aplicar</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Advisor Comments */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-600" />
              <h2 className="font-semibold text-gray-900">Comentarios del asesor</h2>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Agrega observaciones o notas relevantes sobre este análisis
            </p>
          </CardHeader>
          <CardContent>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Ejemplo: Cliente con buen historial laboral, ingresos estables en los últimos 3 años..."
              rows={5}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </CardContent>
        </Card>
        
        {/* Actions */}
        <div className="flex justify-between">
          <Button variant="secondary" onClick={onBack}>
            Regresar
          </Button>
          <Button variant="primary" onClick={onNext}>
            Continuar a expediente
          </Button>
        </div>
      </div>
    </div>
  );
}

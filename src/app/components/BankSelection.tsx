import React, { useState } from 'react';
import { ArrowLeft, Building2, CheckCircle2, TrendingUp, Info } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';
import { Badge } from './ui/Badge';

interface Bank {
  id: string;
  name: string;
  logo: string;
  compatible: boolean;
  recommendedCreditType: string;
  estimatedRate: string;
  features: string[];
}

interface BankSelectionProps {
  onBack: () => void;
  onNext: () => void;
}

export function BankSelection({ onBack, onNext }: BankSelectionProps) {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  
  // Mock data - in production this would come from backend
  const banks: Bank[] = [
    {
      id: 'bbva',
      name: 'BBVA',
      logo: '🏦',
      compatible: true,
      recommendedCreditType: 'Crédito Hipotecario Tradicional',
      estimatedRate: '10.5% - 11.2%',
      features: [
        'Plazo hasta 30 años',
        'Financiamiento hasta 90% del valor',
        'Proceso digital completo'
      ]
    },
    {
      id: 'santander',
      name: 'Santander',
      logo: '🏦',
      compatible: true,
      recommendedCreditType: 'Súper Crédito Santander',
      estimatedRate: '10.8% - 11.5%',
      features: [
        'Sin comisión por apertura',
        'Avalúo sin costo',
        'Plazo hasta 25 años'
      ]
    },
    {
      id: 'banorte',
      name: 'Banorte',
      logo: '🏦',
      compatible: true,
      recommendedCreditType: 'Hipoteca Banorte',
      estimatedRate: '10.3% - 10.9%',
      features: [
        'Tasa competitiva',
        'Financiamiento hasta 95%',
        'Pagos quincenales disponibles'
      ]
    },
    {
      id: 'hsbc',
      name: 'HSBC',
      logo: '🏦',
      compatible: false,
      recommendedCreditType: 'No compatible',
      estimatedRate: 'N/A',
      features: [
        'Requiere ingreso mínimo de $45,000',
        'Perfil no cumple requisitos actuales'
      ]
    }
  ];
  
  const clientProfile = {
    amount: '$2,500,000',
    income: '$35,000 mensuales',
    occupation: 'Asalariado',
    age: '35 años',
    creditScore: 'Bueno'
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Perfilamiento y Selección de Banco</h1>
              <p className="mt-1 text-sm text-gray-600">
                Bancos compatibles con el perfil del cliente
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Client Profile Summary */}
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h2 className="font-semibold text-gray-900">Perfil resumido del cliente</h2>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Monto solicitado</p>
                <p className="font-medium text-gray-900">{clientProfile.amount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Ingresos</p>
                <p className="font-medium text-gray-900">{clientProfile.income}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Ocupación</p>
                <p className="font-medium text-gray-900">{clientProfile.occupation}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Edad</p>
                <p className="font-medium text-gray-900">{clientProfile.age}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Score crediticio</p>
                <p className="font-medium text-gray-900">{clientProfile.creditScore}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Info Banner */}
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-gray-900">Selección manual en MVP</p>
                <p className="text-gray-700 mt-1">
                  En esta versión, la selección de banco es manual. En futuras versiones se automatizará 
                  el matching basado en el perfil del cliente y las condiciones de cada banco.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Banks Grid */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Bancos disponibles ({banks.filter(b => b.compatible).length} compatibles)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {banks.map((bank) => (
              <Card 
                key={bank.id}
                className={`transition-all ${
                  !bank.compatible 
                    ? 'opacity-60' 
                    : selectedBank === bank.id 
                      ? 'border-blue-500 border-2 shadow-md' 
                      : 'hover:shadow-md cursor-pointer'
                }`}
                onClick={() => bank.compatible && setSelectedBank(bank.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{bank.logo}</div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{bank.name}</h3>
                        <p className="text-xs text-gray-600 mt-0.5">{bank.recommendedCreditType}</p>
                      </div>
                    </div>
                    {bank.compatible ? (
                      <Badge variant="viable">Compatible</Badge>
                    ) : (
                      <Badge variant="noViable">No compatible</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {bank.compatible && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Tasa estimada anual</p>
                      <p className="text-lg font-semibold text-blue-600">{bank.estimatedRate}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-2">
                      {bank.compatible ? 'Características principales:' : 'Motivo de incompatibilidad:'}
                    </p>
                    <ul className="space-y-1">
                      {bank.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                          {bank.compatible ? (
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Info className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          )}
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                {bank.compatible && selectedBank === bank.id && (
                  <CardFooter className="bg-blue-50 border-t-0">
                    <div className="flex items-center gap-2 text-sm text-blue-700">
                      <Building2 className="w-4 h-4" />
                      Banco seleccionado
                    </div>
                  </CardFooter>
                )}
              </Card>
            ))}
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button variant="secondary" onClick={onBack}>
            Regresar
          </Button>
          <Button 
            variant="primary" 
            onClick={onNext}
            disabled={!selectedBank}
          >
            Preparar solicitud
          </Button>
        </div>
      </div>
    </div>
  );
}

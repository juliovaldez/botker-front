import React from 'react';
import { ArrowLeft, FileCheck, Download, Send, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';
import { Badge } from './ui/Badge';

interface ApplicationGenerationProps {
  onBack: () => void;
  onComplete: () => void;
}

export function ApplicationGeneration({ onBack, onComplete }: ApplicationGenerationProps) {
  const [exported, setExported] = React.useState(false);
  
  const handleExport = () => {
    // Simulate export action
    setExported(true);
    setTimeout(() => {
      alert('Exportación simulada. En producción, aquí se generaría el archivo.');
    }, 300);
  };
  
  const expedienteData = {
    cliente: {
      nombre: 'Juan Pérez García',
      rfc: 'PEGJ850615ABC',
      curp: 'PEGJ850615HDFXXX09',
      telefono: '5512345678',
      email: 'juan.perez@ejemplo.com'
    },
    credito: {
      monto: '$2,500,000',
      banco: 'BBVA',
      tipoCredito: 'Crédito Hipotecario Tradicional',
      tasaEstimada: '10.5% - 11.2%'
    },
    laboral: {
      empresa: 'Tech Solutions SA de CV',
      puesto: 'Gerente de Proyectos',
      antiguedad: '5 años',
      ingresoMensual: '$35,000'
    },
    financiero: {
      banco: 'Santander',
      tieneDeudas: 'No',
      tienenahorros: 'Sí'
    },
    documentos: {
      total: 9,
      validados: 9,
      pendientes: 0
    }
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
              <h1 className="text-2xl font-semibold text-gray-900">Generación de Solicitud Estandarizada</h1>
              <p className="mt-1 text-sm text-gray-600">
                Expediente completo listo para exportar
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Success Banner */}
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-100 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Expediente completo</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Toda la información ha sido capturada y validada. El expediente está listo para 
                  ser exportado a los formatos bancarios requeridos.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Export Info */}
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-gray-900">Esta información podrá exportarse a formatos bancarios</p>
                <p className="text-gray-700 mt-1">
                  El sistema permite generar documentos en los formatos específicos requeridos por cada banco,
                  evitando la captura manual repetida y reduciendo errores.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Client Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-gray-900">Información del cliente</h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Nombre completo</p>
                <p className="font-medium text-gray-900">{expedienteData.cliente.nombre}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">RFC</p>
                  <p className="font-medium text-gray-900 text-sm">{expedienteData.cliente.rfc}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">CURP</p>
                  <p className="font-medium text-gray-900 text-sm">{expedienteData.cliente.curp}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600">Contacto</p>
                <p className="font-medium text-gray-900 text-sm">{expedienteData.cliente.telefono}</p>
                <p className="font-medium text-gray-900 text-sm">{expedienteData.cliente.email}</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-gray-900">Detalles del crédito</h2>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Monto solicitado</p>
                <p className="text-xl font-semibold text-blue-600">{expedienteData.credito.monto}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Banco seleccionado</p>
                <p className="font-medium text-gray-900">{expedienteData.credito.banco}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Tipo de crédito</p>
                <p className="font-medium text-gray-900 text-sm">{expedienteData.credito.tipoCredito}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Tasa estimada</p>
                <p className="font-medium text-gray-900">{expedienteData.credito.tasaEstimada}</p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Employment & Financial Info */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Información laboral y financiera</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-gray-600 mb-3">Datos laborales</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-500">Empresa</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.laboral.empresa}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Puesto</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.laboral.puesto}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Antigüedad</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.laboral.antiguedad}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-3">Ingresos</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-500">Ingreso mensual neto</p>
                    <p className="text-lg font-semibold text-gray-900">{expedienteData.laboral.ingresoMensual}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-3">Situación financiera</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-500">Banco principal</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.financiero.banco}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Deudas actuales</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.financiero.tieneDeudas}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Cuenta con ahorros</p>
                    <p className="font-medium text-gray-900 text-sm">{expedienteData.financiero.tienenahorros}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Documents Status */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Estado de documentación</h2>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <div>
                  <p className="text-xs text-gray-600">Total de documentos</p>
                  <p className="text-2xl font-semibold text-gray-900">{expedienteData.documentos.total}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Validados</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-semibold text-green-600">{expedienteData.documentos.validados}</p>
                    <Badge variant="validado">Completo</Badge>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-green-100 rounded-full">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Export Options */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Opciones de exportación</h2>
            <p className="text-sm text-gray-600 mt-1">
              Descarga el expediente en diferentes formatos según los requisitos del banco
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="secondary" 
              className="w-full justify-start"
              onClick={handleExport}
            >
              <Download className="w-5 h-5" />
              Descargar expediente completo (PDF)
            </Button>
            <Button 
              variant="secondary" 
              className="w-full justify-start"
              onClick={handleExport}
            >
              <Download className="w-5 h-5" />
              Exportar formato BBVA
            </Button>
            <Button 
              variant="secondary" 
              className="w-full justify-start"
              onClick={handleExport}
            >
              <FileCheck className="w-5 h-5" />
              Generar checklist documental
            </Button>
          </CardContent>
        </Card>
        
        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button variant="secondary" onClick={onBack}>
            Regresar
          </Button>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={handleExport}>
              <Download className="w-5 h-5" />
              Exportar
            </Button>
            <Button variant="primary" onClick={onComplete}>
              <Send className="w-5 h-5" />
              Enviar a banco
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

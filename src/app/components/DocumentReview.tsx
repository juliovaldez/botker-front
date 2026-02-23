import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card';
import { FileUpload } from './ui/FileUpload';
import { ProgressBar } from './ui/ProgressBar';

interface Document {
  id: string;
  label: string;
  status: 'pendiente' | 'validado' | 'error';
  fileName?: string;
  observations?: string;
  required: boolean;
}

interface DocumentReviewProps {
  onBack: () => void;
  onNext: () => void;
}

export function DocumentReview({ onBack, onNext }: DocumentReviewProps) {
  const [documents, setDocuments] = useState<Document[]>([
    { id: 'id', label: 'Identificación oficial vigente (INE/Pasaporte)', status: 'pendiente', required: true },
    { id: 'address', label: 'Comprobante de domicilio (no mayor a 3 meses)', status: 'pendiente', required: true },
    { id: 'income1', label: 'Comprobante de ingresos 1 (último mes)', status: 'pendiente', required: true },
    { id: 'income2', label: 'Comprobante de ingresos 2 (mes anterior)', status: 'pendiente', required: true },
    { id: 'income3', label: 'Comprobante de ingresos 3 (2 meses atrás)', status: 'pendiente', required: true },
    { id: 'bank1', label: 'Estado de cuenta bancario 1', status: 'pendiente', required: true },
    { id: 'bank2', label: 'Estado de cuenta bancario 2', status: 'pendiente', required: true },
    { id: 'bank3', label: 'Estado de cuenta bancario 3', status: 'pendiente', required: true },
    { id: 'tax', label: 'Declaración anual de impuestos', status: 'pendiente', required: false }
  ]);
  
  const handleFileSelect = (documentId: string, file: File) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === documentId 
        ? { ...doc, fileName: file.name, status: 'validado' as const }
        : doc
    ));
  };
  
  const handleRemoveFile = (documentId: string) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === documentId 
        ? { ...doc, fileName: undefined, status: 'pendiente' as const }
        : doc
    ));
  };
  
  const handleObservationsChange = (documentId: string, value: string) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === documentId 
        ? { ...doc, observations: value }
        : doc
    ));
  };
  
  const stats = {
    total: documents.length,
    validated: documents.filter(d => d.status === 'validado').length,
    pending: documents.filter(d => d.status === 'pendiente').length,
    error: documents.filter(d => d.status === 'error').length
  };
  
  const requiredDocs = documents.filter(d => d.required);
  const requiredCompleted = requiredDocs.filter(d => d.status === 'validado').length;
  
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
              <h1 className="text-2xl font-semibold text-gray-900">Revisión y Carga Documental</h1>
              <p className="mt-1 text-sm text-gray-600">
                Sube y valida la documentación requerida para el expediente
              </p>
            </div>
          </div>
          <div className="mt-6">
            <ProgressBar 
              current={stats.validated} 
              total={stats.total} 
              label="Documentos completados"
            />
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-gray-900">{stats.validated}</p>
                  <p className="text-sm text-gray-600">Validados</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
                  <p className="text-sm text-gray-600">Pendientes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-gray-900">{stats.error}</p>
                  <p className="text-sm text-gray-600">Con error</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Required Documents Alert */}
        {requiredCompleted < requiredDocs.length && (
          <Card className="mb-6 border-yellow-200 bg-yellow-50">
            <CardContent className="py-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Documentos obligatorios pendientes</p>
                  <p className="text-sm text-gray-700 mt-1">
                    Faltan {requiredDocs.length - requiredCompleted} documentos obligatorios por cargar.
                    Estos documentos son requeridos para continuar con el proceso.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Documents */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-gray-900">Documentos</h2>
            <p className="text-sm text-gray-600 mt-1">
              Sube los documentos en formato PDF, JPG o PNG. Máximo 10MB por archivo.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Identification Section */}
            <div>
              <h3 className="font-medium text-gray-900 mb-4">Identificación y domicilio</h3>
              <div className="space-y-4">
                {documents.filter(d => ['id', 'address'].includes(d.id)).map(doc => (
                  <FileUpload
                    key={doc.id}
                    label={doc.label}
                    status={doc.status}
                    fileName={doc.fileName}
                    observations={doc.observations}
                    onFileSelect={(file) => handleFileSelect(doc.id, file)}
                    onRemove={() => handleRemoveFile(doc.id)}
                    onObservationsChange={(value) => handleObservationsChange(doc.id, value)}
                  />
                ))}
              </div>
            </div>
            
            {/* Income Section */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-4">Comprobantes de ingresos (últimos 3 meses)</h3>
              <div className="space-y-4">
                {documents.filter(d => d.id.startsWith('income')).map(doc => (
                  <FileUpload
                    key={doc.id}
                    label={doc.label}
                    status={doc.status}
                    fileName={doc.fileName}
                    observations={doc.observations}
                    onFileSelect={(file) => handleFileSelect(doc.id, file)}
                    onRemove={() => handleRemoveFile(doc.id)}
                    onObservationsChange={(value) => handleObservationsChange(doc.id, value)}
                  />
                ))}
              </div>
            </div>
            
            {/* Bank Statements Section */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-4">Estados de cuenta bancarios (últimos 3 meses)</h3>
              <div className="space-y-4">
                {documents.filter(d => d.id.startsWith('bank')).map(doc => (
                  <FileUpload
                    key={doc.id}
                    label={doc.label}
                    status={doc.status}
                    fileName={doc.fileName}
                    observations={doc.observations}
                    onFileSelect={(file) => handleFileSelect(doc.id, file)}
                    onRemove={() => handleRemoveFile(doc.id)}
                    onObservationsChange={(value) => handleObservationsChange(doc.id, value)}
                  />
                ))}
              </div>
            </div>
            
            {/* Tax Section */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-4">Documentos fiscales (opcional)</h3>
              <div className="space-y-4">
                {documents.filter(d => d.id === 'tax').map(doc => (
                  <FileUpload
                    key={doc.id}
                    label={doc.label}
                    status={doc.status}
                    fileName={doc.fileName}
                    observations={doc.observations}
                    onFileSelect={(file) => handleFileSelect(doc.id, file)}
                    onRemove={() => handleRemoveFile(doc.id)}
                    onObservationsChange={(value) => handleObservationsChange(doc.id, value)}
                  />
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="secondary" onClick={onBack}>
              Regresar
            </Button>
            <Button 
              variant="primary" 
              onClick={onNext}
              disabled={requiredCompleted < requiredDocs.length}
            >
              Continuar a perfilamiento
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

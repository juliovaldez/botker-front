import React, { useRef } from 'react';
import { Upload, File, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { Badge } from './Badge';

interface FileUploadProps {
  label: string;
  status?: 'pendiente' | 'validado' | 'error';
  fileName?: string;
  onFileSelect: (file: File) => void;
  onRemove?: () => void;
  observations?: string;
  onObservationsChange?: (value: string) => void;
}

export function FileUpload({ 
  label, 
  status = 'pendiente', 
  fileName, 
  onFileSelect, 
  onRemove,
  observations,
  onObservationsChange
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  
  const handleClick = () => {
    inputRef.current?.click();
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };
  
  const statusIcons = {
    pendiente: <Upload className="w-4 h-4 text-gray-400" />,
    validado: <CheckCircle2 className="w-4 h-4 text-green-600" />,
    error: <AlertCircle className="w-4 h-4 text-red-600" />
  };
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <Badge variant={status}>{status === 'validado' ? 'Validado' : status === 'error' ? 'Con error' : 'Pendiente'}</Badge>
      </div>
      
      <div 
        className={`border-2 border-dashed rounded-lg p-4 transition-colors cursor-pointer
          ${status === 'error' ? 'border-red-300 bg-red-50' : 
            status === 'validado' ? 'border-green-300 bg-green-50' : 
            'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
        onClick={handleClick}
      >
        <input 
          ref={inputRef}
          type="file" 
          className="hidden" 
          onChange={handleChange}
          accept=".pdf,.jpg,.jpeg,.png"
        />
        
        <div className="flex items-center gap-3">
          {statusIcons[status]}
          {fileName ? (
            <div className="flex-1 flex items-center gap-2">
              <File className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-700">{fileName}</span>
            </div>
          ) : (
            <span className="text-sm text-gray-500">Haz click para seleccionar archivo</span>
          )}
          {fileName && onRemove && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>
      </div>
      
      {onObservationsChange && (
        <textarea
          placeholder="Observaciones (opcional)"
          value={observations || ''}
          onChange={(e) => onObservationsChange(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          rows={2}
        />
      )}
    </div>
  );
}

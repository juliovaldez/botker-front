import React from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';

interface Client {
  id: string;
  name: string;
  amount: number;
  status: 'nuevo' | 'analisis' | 'incompleto' | 'listo';
  date: string;
}

interface DashboardProps {
  clients: Client[];
  onNewClient: () => void;
  onSelectClient: (clientId: string) => void;
}

export function Dashboard({ clients, onNewClient, onSelectClient }: DashboardProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState<string>('all');
  
  const statusLabels = {
    nuevo: 'Nuevo',
    analisis: 'En análisis',
    incompleto: 'Expediente incompleto',
    listo: 'Listo para enviar a bancos'
  };
  
  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || client.status === filterStatus;
    return matchesSearch && matchesFilter;
  });
  
  const stats = {
    total: clients.length,
    nuevo: clients.filter(c => c.status === 'nuevo').length,
    analisis: clients.filter(c => c.status === 'analisis').length,
    listo: clients.filter(c => c.status === 'listo').length
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Gestión de Créditos Hipotecarios</h1>
              <p className="mt-1 text-sm text-gray-600">Panel de asesores financieros</p>
            </div>
            <Button variant="primary" size="lg" onClick={onNewClient}>
              <Plus className="w-5 h-5" />
              Nuevo cliente
            </Button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="py-5">
              <p className="text-sm font-medium text-gray-600">Total de clientes</p>
              <p className="text-3xl font-semibold text-gray-900 mt-2">{stats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-5">
              <p className="text-sm font-medium text-gray-600">Nuevos</p>
              <p className="text-3xl font-semibold text-blue-600 mt-2">{stats.nuevo}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-5">
              <p className="text-sm font-medium text-gray-600">En análisis</p>
              <p className="text-3xl font-semibold text-yellow-600 mt-2">{stats.analisis}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-5">
              <p className="text-sm font-medium text-gray-600">Listos</p>
              <p className="text-3xl font-semibold text-green-600 mt-2">{stats.listo}</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar por nombre del cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="text-gray-400 w-5 h-5" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="all">Todos los estados</option>
                  <option value="nuevo">Nuevo</option>
                  <option value="analisis">En análisis</option>
                  <option value="incompleto">Expediente incompleto</option>
                  <option value="listo">Listo para enviar</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Client List */}
        <div className="space-y-3">
          {filteredClients.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-gray-500">No se encontraron clientes</p>
                <Button variant="secondary" size="sm" onClick={onNewClient} className="mt-4">
                  <Plus className="w-4 h-4" />
                  Crear primer cliente
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredClients.map((client) => (
              <Card 
                key={client.id} 
                onClick={() => onSelectClient(client.id)}
                className="hover:shadow-md"
              >
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-gray-900">{client.name}</h3>
                        <Badge variant={client.status}>
                          {statusLabels[client.status]}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6 mt-2 text-sm text-gray-600">
                        <span>Monto: ${client.amount.toLocaleString('es-MX')}</span>
                        <span>Fecha: {client.date}</span>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      Ver detalle
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

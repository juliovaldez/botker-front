import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, Table } from 'react-bootstrap';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import clsx from 'clsx';
import { useClientStore } from '../../store/clientStore';

ChartJS.register(ArcElement, Tooltip, Legend);

interface DashboardProps {
  onNewClient: () => void;
  onSelectClient: (clientId: string) => void;
}

const STATUS_LABELS: Record<string, string> = {
  nuevo:      'Nuevo',
  analisis:   'En análisis',
  incompleto: 'Expediente incompleto',
  listo:      'Listo para enviar',
};

const STATUS_BADGE: Record<string, string> = {
  nuevo:      'primary',
  analisis:   'warning',
  incompleto: 'danger',
  listo:      'success',
};

export function Dashboard({ onNewClient, onSelectClient }: DashboardProps) {
  const { clients } = useClientStore();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = clients.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = {
    total:      clients.length,
    nuevo:      clients.filter((c) => c.status === 'nuevo').length,
    analisis:   clients.filter((c) => c.status === 'analisis').length,
    incompleto: clients.filter((c) => c.status === 'incompleto').length,
    listo:      clients.filter((c) => c.status === 'listo').length,
  };

  const chartData = {
    labels: ['Nuevos', 'En análisis', 'Incompletos', 'Listos'],
    datasets: [{
      data: [stats.nuevo, stats.analisis, stats.incompleto, stats.listo],
      backgroundColor: ['#0d6efd', '#ffc107', '#dc3545', '#198754'],
      borderWidth: 2,
      borderColor: '#fff',
    }],
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="fs-4 fw-semibold mb-0">Gestión de Créditos Hipotecarios</h1>
              <p className="text-muted small mb-0">Panel de asesores financieros</p>
            </div>
            <Button variant="primary" onClick={onNewClient}>
              <i className="bi bi-person-plus me-2" />
              Nuevo cliente
            </Button>
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4">
        <Row className="g-3 mb-4">
          {/* Stats cards */}
          {[
            { label: 'Total', value: stats.total,      color: 'text-dark' },
            { label: 'Nuevos',      value: stats.nuevo,      color: 'text-primary' },
            { label: 'En análisis', value: stats.analisis,   color: 'text-warning' },
            { label: 'Listos',      value: stats.listo,      color: 'text-success' },
          ].map((s) => (
            <Col key={s.label} xs={6} md={3}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <p className="text-muted small mb-1">{s.label}</p>
                  <p className={`fs-2 fw-semibold mb-0 ${s.color}`}>{s.value}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="g-3 mb-4">
          {/* Chart */}
          <Col md={4}>
            <Card className="shadow-sm h-100">
              <Card.Header className="fw-semibold bg-white border-bottom">
                Distribución por estado
              </Card.Header>
              <Card.Body className="d-flex align-items-center justify-content-center py-4">
                <div style={{ maxWidth: 220 }}>
                  <Doughnut
                    data={chartData}
                    options={{
                      plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } },
                      cutout: '65%',
                    }}
                  />
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Filters + table */}
          <Col md={8}>
            <Card className="shadow-sm">
              <Card.Header className="bg-white border-bottom">
                <Row className="g-2 align-items-center">
                  <Col md={7}>
                    <div className="input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-search text-muted" />
                      </span>
                      <Form.Control
                        placeholder="Buscar por nombre..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>
                  </Col>
                  <Col md={5}>
                    <Form.Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                      <option value="all">Todos los estados</option>
                      <option value="nuevo">Nuevo</option>
                      <option value="analisis">En análisis</option>
                      <option value="incompleto">Incompleto</option>
                      <option value="listo">Listo</option>
                    </Form.Select>
                  </Col>
                </Row>
              </Card.Header>
              <Card.Body className="p-0">
                <Table hover responsive className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Cliente</th>
                      <th>Monto</th>
                      <th>Estado</th>
                      <th>Fecha</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center text-muted py-4">
                          No se encontraron clientes
                        </td>
                      </tr>
                    ) : (
                      filtered.map((client) => (
                        <tr
                          key={client.id}
                          className={clsx('card-hoverable')}
                          onClick={() => onSelectClient(client.id)}
                        >
                          <td className="fw-semibold align-middle">{client.name}</td>
                          <td className="align-middle">
                            ${client.amount.toLocaleString('es-MX')}
                          </td>
                          <td className="align-middle">
                            <Badge bg={STATUS_BADGE[client.status]} className="fw-normal">
                              {STATUS_LABELS[client.status]}
                            </Badge>
                          </td>
                          <td className="align-middle text-muted small">{client.date}</td>
                          <td className="align-middle">
                            <Button size="sm" variant="outline-primary">
                              Ver
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

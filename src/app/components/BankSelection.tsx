import { useState } from 'react';
import { Container, Card, Button, Badge, Alert, Row, Col, ListGroup } from 'react-bootstrap';
import clsx from 'clsx';

interface Bank {
  id: string;
  name: string;
  icon: string;
  compatible: boolean;
  creditType: string;
  rate: string;
  features: string[];
}

interface BankSelectionProps {
  onBack: () => void;
  onNext: () => void;
}

const BANKS: Bank[] = [
  {
    id: 'bbva', name: 'BBVA', icon: 'bi-bank2', compatible: true,
    creditType: 'Crédito Hipotecario Tradicional', rate: '10.5% – 11.2%',
    features: ['Plazo hasta 30 años', 'Financiamiento hasta 90%', 'Proceso digital completo'],
  },
  {
    id: 'santander', name: 'Santander', icon: 'bi-building', compatible: true,
    creditType: 'Súper Crédito Santander', rate: '10.8% – 11.5%',
    features: ['Sin comisión por apertura', 'Avalúo sin costo', 'Plazo hasta 25 años'],
  },
  {
    id: 'banorte', name: 'Banorte', icon: 'bi-bank', compatible: true,
    creditType: 'Hipoteca Banorte', rate: '10.3% – 10.9%',
    features: ['Tasa competitiva', 'Financiamiento hasta 95%', 'Pagos quincenales disponibles'],
  },
  {
    id: 'hsbc', name: 'HSBC', icon: 'bi-building-fill', compatible: false,
    creditType: 'No compatible', rate: 'N/A',
    features: ['Requiere ingreso mínimo de $45,000', 'Perfil no cumple requisitos actuales'],
  },
];

const CLIENT_PROFILE = {
  amount: '$2,500,000', income: '$35,000/mes', occupation: 'Asalariado',
  age: '35 años', score: 'Bueno',
};

export function BankSelection({ onBack, onNext }: BankSelectionProps) {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div>
              <h1 className="fs-4 fw-semibold mb-0">Perfilamiento y Selección de Banco</h1>
              <p className="text-muted small mb-0">Bancos compatibles con el perfil del cliente</p>
            </div>
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 960 }}>
        {/* Client profile summary */}
        <Card className="shadow-sm mb-3 border-primary border-opacity-25 bg-primary bg-opacity-10">
          <Card.Header className="bg-transparent border-0 fw-semibold">
            <i className="bi bi-person-badge me-2 text-primary" />Perfil resumido del cliente
          </Card.Header>
          <Card.Body className="pt-0">
            <Row className="g-2">
              {Object.entries(CLIENT_PROFILE).map(([key, val]) => (
                <Col key={key} xs={6} md>
                  <p className="text-muted small mb-0 text-capitalize">{key === 'score' ? 'Score crediticio' : key}</p>
                  <p className="fw-medium mb-0 small">{val}</p>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        <Alert variant="warning" className="d-flex gap-2 align-items-start mb-3">
          <i className="bi bi-info-circle-fill mt-1" />
          <div className="small">
            <strong>Selección manual en MVP</strong> — En futuras versiones se automatizará el
            matching basado en el perfil del cliente y las condiciones de cada banco.
          </div>
        </Alert>

        <h6 className="fw-semibold mb-3">
          Bancos disponibles
          <Badge bg="primary" className="ms-2 fw-normal">{BANKS.filter((b) => b.compatible).length} compatibles</Badge>
        </h6>

        <Row className="g-3 mb-4">
          {BANKS.map((bank) => (
            <Col key={bank.id} md={6}>
              <Card
                className={clsx('shadow-sm h-100', {
                  'opacity-50':           !bank.compatible,
                  'border-primary border-2': bank.compatible && selectedBank === bank.id,
                  'card-hoverable':       bank.compatible,
                })}
                onClick={() => bank.compatible && setSelectedBank(bank.id)}
              >
                <Card.Header className="bg-white d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <i className={`bi ${bank.icon} fs-4 text-primary`} />
                    <div>
                      <div className="fw-semibold">{bank.name}</div>
                      <div className="text-muted small">{bank.creditType}</div>
                    </div>
                  </div>
                  <Badge bg={bank.compatible ? 'success' : 'secondary'}>
                    {bank.compatible ? 'Compatible' : 'No compatible'}
                  </Badge>
                </Card.Header>
                <Card.Body>
                  {bank.compatible && (
                    <div className="bg-light rounded p-2 mb-3 text-center">
                      <div className="text-muted small">Tasa estimada anual</div>
                      <div className="fs-5 fw-semibold text-primary">{bank.rate}</div>
                    </div>
                  )}
                  <ListGroup variant="flush" className="small">
                    {bank.features.map((f, i) => (
                      <ListGroup.Item key={i} className="px-0 py-1 border-0 d-flex align-items-start gap-2">
                        <i className={`bi ${bank.compatible ? 'bi-check-circle-fill text-success' : 'bi-info-circle text-muted'} mt-1`} />
                        {f}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
                {selectedBank === bank.id && (
                  <Card.Footer className="bg-primary bg-opacity-10 text-primary small fw-medium">
                    <i className="bi bi-building-check me-2" />Banco seleccionado
                  </Card.Footer>
                )}
              </Card>
            </Col>
          ))}
        </Row>

        <div className="d-flex justify-content-between">
          <Button variant="outline-secondary" onClick={onBack}>
            <i className="bi bi-arrow-left me-2" />Regresar
          </Button>
          <Button variant="primary" onClick={onNext} disabled={!selectedBank}>
            Preparar solicitud<i className="bi bi-arrow-right ms-2" />
          </Button>
        </div>
      </Container>
    </div>
  );
}

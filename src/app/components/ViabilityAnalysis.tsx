import { useMemo, useState } from 'react';
import { Container, Card, Button, Badge, Alert, Form, Row, Col } from 'react-bootstrap';
import { ClientData } from '../../store/clientStore';

interface ViabilityAnalysisProps {
  clientData: ClientData;
  onBack: () => void;
  onNext: () => void;
}

type Viability = 'viable' | 'conObservaciones' | 'noViable';

const INCOME_LEVELS: Record<string, string> = {
  '0-15000':      'Menos de $15,000',
  '15000-30000':  '$15,000 – $30,000',
  '30000-50000':  '$30,000 – $50,000',
  '50000-100000': '$50,000 – $100,000',
  '100000+':      'Más de $100,000',
};

function calculateViability(amount: string, incomeLevel: string): Viability {
  const amt = parseFloat(amount);
  if (incomeLevel === '100000+'      && amt <= 5000000) return 'viable';
  if (incomeLevel === '50000-100000' && amt <= 3000000) return 'viable';
  if (incomeLevel === '30000-50000'  && amt <= 2000000) return 'conObservaciones';
  if (incomeLevel === '15000-30000'  && amt <= 1000000) return 'conObservaciones';
  return 'noViable';
}

const VIABILITY_CONFIG: Record<Viability, { variant: string; badgeBg: string; icon: string; title: string; description: string }> = {
  viable: {
    variant:     'success',
    badgeBg:     'success',
    icon:        'bi-check-circle-fill',
    title:       'Perfil Viable',
    description: 'El perfil del cliente cumple con los criterios básicos para solicitar el crédito hipotecario.',
  },
  conObservaciones: {
    variant:     'warning',
    badgeBg:     'warning',
    icon:        'bi-exclamation-triangle-fill',
    title:       'Viable con Observaciones',
    description: 'El perfil es viable pero requiere análisis adicional o documentación complementaria.',
  },
  noViable: {
    variant:     'danger',
    badgeBg:     'danger',
    icon:        'bi-x-circle-fill',
    title:       'Perfil No Viable',
    description: 'El perfil del cliente no cumple con los criterios básicos. Se recomienda revisar las condiciones.',
  },
};

export function ViabilityAnalysis({ clientData, onBack, onNext }: ViabilityAnalysisProps) {
  const [comments, setComments] = useState('');
  const viability = useMemo(
    () => calculateViability(clientData.amount, clientData.incomeLevel),
    [clientData.amount, clientData.incomeLevel]
  );
  const cfg = VIABILITY_CONFIG[viability];

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div>
              <h1 className="fs-4 fw-semibold mb-0">Análisis Preliminar de Viabilidad</h1>
              <p className="text-muted small mb-0">{clientData.name}</p>
            </div>
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 800 }}>
        {/* Summary */}
        <Card className="shadow-sm mb-3">
          <Card.Header className="bg-white fw-semibold">Resumen de información capturada</Card.Header>
          <Card.Body>
            <Row className="g-3">
              {[
                { label: 'Cliente',                value: clientData.name },
                { label: 'Monto solicitado',       value: `$${parseFloat(clientData.amount).toLocaleString('es-MX')}` },
                { label: 'Actividad laboral',      value: clientData.occupation },
                { label: 'Nivel de ingresos',      value: INCOME_LEVELS[clientData.incomeLevel] ?? clientData.incomeLevel },
                { label: 'Comprobación',            value: clientData.incomeProof.replace('-', ' '), wide: true },
              ].map((item) => (
                <Col key={item.label} xs={12} md={item.wide ? 12 : 6}>
                  <p className="text-muted small mb-0">{item.label}</p>
                  <p className="fw-medium mb-0 text-capitalize">{item.value}</p>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        {/* Viability result */}
        <Alert variant={cfg.variant} className="d-flex align-items-start gap-3 mb-3 shadow-sm">
          <i className={`bi ${cfg.icon} fs-3 mt-1`} />
          <div className="flex-grow-1">
            <div className="d-flex align-items-center gap-2 mb-1">
              <strong className="fs-5">{cfg.title}</strong>
              <Badge bg={cfg.badgeBg}>{cfg.title}</Badge>
            </div>
            <p className="mb-0">{cfg.description}</p>

            {viability === 'conObservaciones' && (
              <ul className="mt-2 mb-0 small">
                <li>Verificar capacidad de pago vs monto solicitado</li>
                <li>Solicitar documentación adicional de ingresos</li>
                <li>Evaluar historial crediticio</li>
              </ul>
            )}
            {viability === 'noViable' && (
              <ul className="mt-2 mb-0 small">
                <li>Reducir el monto del crédito solicitado</li>
                <li>Evaluar opciones de co-acreditado</li>
                <li>Fortalecer el perfil financiero antes de aplicar</li>
              </ul>
            )}
          </div>
        </Alert>

        {/* Comments */}
        <Card className="shadow-sm mb-4">
          <Card.Header className="bg-white">
            <i className="bi bi-journal-text me-2 text-muted" />
            <span className="fw-semibold">Comentarios del asesor</span>
            <div className="text-muted small fw-normal">Agrega observaciones o notas relevantes</div>
          </Card.Header>
          <Card.Body>
            <Form.Control
              as="textarea"
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Ejemplo: Cliente con buen historial laboral, ingresos estables en los últimos 3 años..."
            />
          </Card.Body>
        </Card>

        <div className="d-flex justify-content-between">
          <Button variant="outline-secondary" onClick={onBack}>
            <i className="bi bi-arrow-left me-2" />Regresar
          </Button>
          <Button variant="primary" onClick={onNext}>
            Continuar a expediente<i className="bi bi-arrow-right ms-2" />
          </Button>
        </div>
      </Container>
    </div>
  );
}

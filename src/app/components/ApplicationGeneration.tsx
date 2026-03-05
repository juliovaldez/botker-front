import { useState } from 'react';
import { Container, Card, Button, Badge, Alert, Row, Col, ListGroup } from 'react-bootstrap';
import { toast } from 'react-toastify';

interface ApplicationGenerationProps {
  onBack: () => void;
  onComplete: () => void;
}

const EXPEDIENTE = {
  cliente: {
    nombre: 'Juan Pérez García',
    rfc:    'PEGJ850615ABC',
    curp:   'PEGJ850615HDFXXX09',
    tel:    '5512345678',
    email:  'juan.perez@ejemplo.com',
  },
  credito: {
    monto:  '$2,500,000',
    banco:  'BBVA',
    tipo:   'Crédito Hipotecario Tradicional',
    tasa:   '10.5% – 11.2%',
  },
  laboral: {
    empresa:   'Tech Solutions SA de CV',
    puesto:    'Gerente de Proyectos',
    antiguedad: '5 años',
    ingreso:   '$35,000 / mes',
  },
  financiero: {
    banco:   'Santander',
    deudas:  'No',
    ahorros: 'Sí',
  },
  docs: { total: 9, validados: 9 },
};

export function ApplicationGeneration({ onBack, onComplete }: ApplicationGenerationProps) {
  const [sent, setSent] = useState(false);

  const handleExport = (format: string) => {
    toast.info(`Exportando ${format}… (simulado en MVP)`);
  };

  const handleSend = () => {
    setSent(true);
    setTimeout(() => onComplete(), 1200);
  };

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div>
              <h1 className="fs-4 fw-semibold mb-0">Generación de Solicitud Estandarizada</h1>
              <p className="text-muted small mb-0">Expediente completo listo para exportar</p>
            </div>
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 960 }}>
        {/* Success banner */}
        <Alert variant="success" className="d-flex gap-3 align-items-start mb-3 shadow-sm">
          <i className="bi bi-check-circle-fill fs-3 mt-1" />
          <div>
            <strong className="d-block">Expediente completo</strong>
            Toda la información ha sido capturada y validada. El expediente está listo para ser
            exportado a los formatos bancarios requeridos.
          </div>
        </Alert>

        <Alert variant="info" className="d-flex gap-2 align-items-start mb-4">
          <i className="bi bi-file-earmark-check mt-1" />
          <div className="small">
            <strong>Esta información podrá exportarse a formatos bancarios</strong>
            <br />
            El sistema genera documentos en los formatos específicos requeridos por cada banco,
            evitando la captura manual repetida y reduciendo errores.
          </div>
        </Alert>

        <Row className="g-3 mb-3">
          {/* Client info */}
          <Col md={6}>
            <Card className="shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">
                <i className="bi bi-person me-2 text-primary" />Información del cliente
              </Card.Header>
              <Card.Body>
                <p className="text-muted small mb-0">Nombre completo</p>
                <p className="fw-semibold">{EXPEDIENTE.cliente.nombre}</p>
                <Row>
                  <Col xs={6}>
                    <p className="text-muted small mb-0">RFC</p>
                    <p className="small fw-medium">{EXPEDIENTE.cliente.rfc}</p>
                  </Col>
                  <Col xs={6}>
                    <p className="text-muted small mb-0">CURP</p>
                    <p className="small fw-medium">{EXPEDIENTE.cliente.curp}</p>
                  </Col>
                </Row>
                <p className="text-muted small mb-0">Contacto</p>
                <p className="small mb-0">{EXPEDIENTE.cliente.tel}</p>
                <p className="small">{EXPEDIENTE.cliente.email}</p>
              </Card.Body>
            </Card>
          </Col>

          {/* Credit info */}
          <Col md={6}>
            <Card className="shadow-sm h-100">
              <Card.Header className="bg-white fw-semibold">
                <i className="bi bi-house me-2 text-primary" />Detalles del crédito
              </Card.Header>
              <Card.Body>
                <p className="text-muted small mb-0">Monto solicitado</p>
                <p className="fs-4 fw-semibold text-primary">{EXPEDIENTE.credito.monto}</p>
                <Row className="g-2">
                  {[
                    { label: 'Banco', val: EXPEDIENTE.credito.banco },
                    { label: 'Tipo',  val: EXPEDIENTE.credito.tipo  },
                    { label: 'Tasa',  val: EXPEDIENTE.credito.tasa  },
                  ].map((i) => (
                    <Col key={i.label} xs={12}>
                      <p className="text-muted small mb-0">{i.label}</p>
                      <p className="small fw-medium mb-0">{i.val}</p>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Employment + financial */}
        <Card className="shadow-sm mb-3">
          <Card.Header className="bg-white fw-semibold">
            <i className="bi bi-briefcase me-2 text-primary" />Información laboral y financiera
          </Card.Header>
          <Card.Body>
            <Row className="g-3">
              <Col md={4}>
                <p className="text-muted small fw-semibold mb-2">Datos laborales</p>
                {Object.entries(EXPEDIENTE.laboral).map(([k, v]) => (
                  <div key={k} className="mb-1">
                    <p className="text-muted small mb-0 text-capitalize">{k}</p>
                    <p className="small fw-medium mb-0">{v}</p>
                  </div>
                ))}
              </Col>
              <Col md={4}>
                <p className="text-muted small fw-semibold mb-2">Situación financiera</p>
                {Object.entries(EXPEDIENTE.financiero).map(([k, v]) => (
                  <div key={k} className="mb-1">
                    <p className="text-muted small mb-0 text-capitalize">{k}</p>
                    <p className="small fw-medium mb-0">{v}</p>
                  </div>
                ))}
              </Col>
              <Col md={4}>
                <p className="text-muted small fw-semibold mb-2">Estado de documentación</p>
                <div className="text-center py-2">
                  <div className="fs-3 fw-semibold text-success">{EXPEDIENTE.docs.validados}/{EXPEDIENTE.docs.total}</div>
                  <Badge bg="success">Completo</Badge>
                  <p className="text-muted small mt-1 mb-0">Documentos validados</p>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Export options */}
        <Card className="shadow-sm mb-4">
          <Card.Header className="bg-white fw-semibold">
            <i className="bi bi-download me-2 text-primary" />Opciones de exportación
          </Card.Header>
          <Card.Body>
            <ListGroup variant="flush">
              {[
                { icon: 'bi-file-earmark-pdf',  label: 'Descargar expediente completo (PDF)', format: 'PDF completo' },
                { icon: 'bi-bank2',             label: 'Exportar formato BBVA',               format: 'Formato BBVA' },
                { icon: 'bi-list-check',        label: 'Generar checklist documental',        format: 'Checklist' },
              ].map((opt) => (
                <ListGroup.Item key={opt.format} className="px-0">
                  <Button
                    variant="outline-secondary"
                    className="w-100 text-start"
                    onClick={() => handleExport(opt.format)}
                  >
                    <i className={`bi ${opt.icon} me-2 text-primary`} />
                    {opt.label}
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card.Body>
        </Card>

        <div className="d-flex justify-content-between">
          <Button variant="outline-secondary" onClick={onBack}>
            <i className="bi bi-arrow-left me-2" />Regresar
          </Button>
          <div className="d-flex gap-2">
            <Button variant="outline-primary" onClick={() => handleExport('PDF completo')}>
              <i className="bi bi-download me-2" />Exportar
            </Button>
            <Button variant="success" onClick={handleSend} disabled={sent}>
              {sent ? (
                <><span className="spinner-border spinner-border-sm me-2" />Enviando…</>
              ) : (
                <><i className="bi bi-send me-2" />Enviar a banco</>
              )}
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

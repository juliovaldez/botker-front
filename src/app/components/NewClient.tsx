import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Container, Card, Button, Form, Row, Col, Alert } from 'react-bootstrap';
import { ClientData } from '../../store/clientStore';

const schema = z.object({
  name:        z.string().min(1, 'El nombre del cliente es obligatorio'),
  amount:      z.string().min(1, 'El monto es obligatorio')
                 .refine((v) => parseFloat(v) > 0, 'El monto debe ser mayor a 0'),
  occupation:  z.string().min(1, 'La actividad laboral es obligatoria'),
  incomeLevel: z.string().min(1, 'El nivel de ingresos es obligatorio'),
  incomeProof: z.string().min(1, 'La forma de comprobación es obligatoria'),
});

interface NewClientProps {
  onBack: () => void;
  onNext: (data: ClientData) => void;
}

export function NewClient({ onBack, onNext }: NewClientProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
  } = useForm<ClientData>({ resolver: zodResolver(schema) });

  const watchedName   = watch('name');
  const watchedAmount = watch('amount');
  const autoSaveActive = !!(watchedName || watchedAmount);

  useEffect(() => {
    // Auto-save indicator (visual only, in production would persist to API)
  }, [watchedName, watchedAmount]);

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div className="flex-grow-1">
              <h1 className="fs-4 fw-semibold mb-0">Nuevo Cliente</h1>
              <p className="text-muted small mb-0">Información básica</p>
            </div>
            {isDirty && autoSaveActive && (
              <span className="text-success small">
                <i className="bi bi-check-circle me-1" />
                Borrador activo
              </span>
            )}
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 720 }}>
        <Form onSubmit={handleSubmit(onNext)}>
          <Card className="shadow-sm">
            <Card.Header className="bg-white fw-semibold">
              Datos del cliente
              <div className="text-muted small fw-normal mt-1">
                Los campos marcados con * son obligatorios.
              </div>
            </Card.Header>
            <Card.Body className="py-4">
              <Row className="g-3">
                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>Nombre del cliente *</Form.Label>
                    <Form.Control
                      {...register('name')}
                      placeholder="Ej: Juan Pérez García"
                      isInvalid={!!errors.name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>Monto de crédito solicitado (MXN) *</Form.Label>
                    <Form.Control
                      type="number"
                      {...register('amount')}
                      placeholder="Ej: 2500000"
                      isInvalid={!!errors.amount}
                    />
                    <Form.Text className="text-muted">Monto en pesos mexicanos</Form.Text>
                    <Form.Control.Feedback type="invalid">
                      {errors.amount?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Actividad laboral / Giro *</Form.Label>
                    <Form.Select {...register('occupation')} isInvalid={!!errors.occupation}>
                      <option value="">Selecciona...</option>
                      <option value="asalariado">Asalariado</option>
                      <option value="independiente">Independiente / Honorarios</option>
                      <option value="empresario">Empresario</option>
                      <option value="comerciante">Comerciante</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Principal fuente de ingresos</Form.Text>
                    <Form.Control.Feedback type="invalid">
                      {errors.occupation?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Nivel de ingresos mensuales *</Form.Label>
                    <Form.Select {...register('incomeLevel')} isInvalid={!!errors.incomeLevel}>
                      <option value="">Selecciona...</option>
                      <option value="0-15000">Menos de $15,000</option>
                      <option value="15000-30000">$15,000 – $30,000</option>
                      <option value="30000-50000">$30,000 – $50,000</option>
                      <option value="50000-100000">$50,000 – $100,000</option>
                      <option value="100000+">Más de $100,000</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {errors.incomeLevel?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>Forma de comprobación de ingresos *</Form.Label>
                    <Form.Select {...register('incomeProof')} isInvalid={!!errors.incomeProof}>
                      <option value="">Selecciona...</option>
                      <option value="nomina">Nómina</option>
                      <option value="estados-cuenta">Estados de cuenta bancarios</option>
                      <option value="declaraciones">Declaraciones fiscales</option>
                      <option value="ingresos-mixtos">Ingresos mixtos</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Indica cómo el cliente comprueba sus ingresos</Form.Text>
                    <Form.Control.Feedback type="invalid">
                      {errors.incomeProof?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                {Object.keys(errors).length > 0 && (
                  <Col xs={12}>
                    <Alert variant="danger" className="py-2 mb-0">
                      <i className="bi bi-exclamation-triangle me-2" />
                      Por favor corrige los campos marcados en rojo.
                    </Alert>
                  </Col>
                )}
              </Row>
            </Card.Body>
            <Card.Footer className="bg-white d-flex justify-content-between">
              <Button variant="outline-secondary" onClick={onBack} type="button">
                Cancelar
              </Button>
              <Button variant="primary" type="submit">
                Continuar a análisis de viabilidad
                <i className="bi bi-arrow-right ms-2" />
              </Button>
            </Card.Footer>
          </Card>
        </Form>
      </Container>
    </div>
  );
}

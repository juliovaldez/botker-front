import { useState } from 'react';
import { Container, Card, Button, Form, Row, Col, Tab, Tabs, ProgressBar } from 'react-bootstrap';

interface ClientRecordProps {
  onBack: () => void;
  onNext: () => void;
}

export function ClientRecord({ onBack, onNext }: ClientRecordProps) {
  const [personalData, setPersonalData] = useState({
    rfc: '', curp: '', birthdate: '', phone: '', email: '', maritalStatus: '',
  });
  const [laboralData, setLaboralData] = useState({
    company: '', position: '', seniority: '', monthlyIncome: '', employmentType: '',
  });
  const [financialData, setFinancialData] = useState({
    bank: '', bankAccount: '', hasDebts: '', monthlyDebts: '', hasSavings: '',
  });

  const progressSections = [
    Object.values(personalData).filter(Boolean).length >= 4,
    Object.values(laboralData).filter(Boolean).length >= 3,
    Object.values(financialData).filter(Boolean).length >= 3,
  ];
  const completedSections = progressSections.filter(Boolean).length;
  const progressPct = Math.round((completedSections / 3) * 100);

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div className="flex-grow-1">
              <h1 className="fs-4 fw-semibold mb-0">Integración de Expediente</h1>
              <p className="text-muted small mb-0">
                Captura la información una sola vez — se reutilizará para todos los bancos
              </p>
            </div>
          </div>
          <div className="mt-3">
            <div className="d-flex justify-content-between small text-muted mb-1">
              <span>Progreso del expediente</span>
              <span>{completedSections} / 3 secciones</span>
            </div>
            <ProgressBar now={progressPct} variant="primary" style={{ height: 8 }} />
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 900 }}>
        <Card className="shadow-sm">
          <Card.Body className="p-0">
            <Tabs defaultActiveKey="personal" className="px-3 pt-2" justify>
              {/* Personal */}
              <Tab eventKey="personal" title={<><i className="bi bi-person me-1" />Datos Personales</>}>
                <div className="p-4">
                  <p className="text-muted small mb-3">
                    Información personal del cliente. Se utilizará para todos los bancos.
                  </p>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>RFC</Form.Label>
                        <Form.Control
                          value={personalData.rfc}
                          onChange={(e) => setPersonalData({ ...personalData, rfc: e.target.value.toUpperCase() })}
                          placeholder="XAXX010101000"
                          maxLength={13}
                        />
                        <Form.Text className="text-muted">13 caracteres con homoclave</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>CURP</Form.Label>
                        <Form.Control
                          value={personalData.curp}
                          onChange={(e) => setPersonalData({ ...personalData, curp: e.target.value.toUpperCase() })}
                          placeholder="XAXX010101HDFXXX00"
                          maxLength={18}
                        />
                        <Form.Text className="text-muted">18 caracteres</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Fecha de nacimiento</Form.Label>
                        <Form.Control
                          type="date"
                          value={personalData.birthdate}
                          onChange={(e) => setPersonalData({ ...personalData, birthdate: e.target.value })}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Teléfono</Form.Label>
                        <Form.Control
                          type="tel"
                          value={personalData.phone}
                          onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                          placeholder="5512345678"
                        />
                        <Form.Text className="text-muted">10 dígitos</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Correo electrónico</Form.Label>
                        <Form.Control
                          type="email"
                          value={personalData.email}
                          onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
                          placeholder="correo@ejemplo.com"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Estado civil</Form.Label>
                        <Form.Select
                          value={personalData.maritalStatus}
                          onChange={(e) => setPersonalData({ ...personalData, maritalStatus: e.target.value })}
                        >
                          <option value="">Selecciona...</option>
                          <option value="soltero">Soltero(a)</option>
                          <option value="casado">Casado(a)</option>
                          <option value="union-libre">Unión libre</option>
                          <option value="divorciado">Divorciado(a)</option>
                          <option value="viudo">Viudo(a)</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </Tab>

              {/* Laboral */}
              <Tab eventKey="laboral" title={<><i className="bi bi-briefcase me-1" />Datos Laborales</>}>
                <div className="p-4">
                  <p className="text-muted small mb-3">Información laboral y de ingresos del cliente.</p>
                  <Row className="g-3">
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label>Empresa / Razón social</Form.Label>
                        <Form.Control
                          value={laboralData.company}
                          onChange={(e) => setLaboralData({ ...laboralData, company: e.target.value })}
                          placeholder="Nombre de la empresa"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Puesto / Cargo</Form.Label>
                        <Form.Control
                          value={laboralData.position}
                          onChange={(e) => setLaboralData({ ...laboralData, position: e.target.value })}
                          placeholder="Gerente, Analista, etc."
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Antigüedad (años)</Form.Label>
                        <Form.Control
                          type="number"
                          value={laboralData.seniority}
                          onChange={(e) => setLaboralData({ ...laboralData, seniority: e.target.value })}
                          placeholder="3"
                        />
                        <Form.Text className="text-muted">Años en la empresa actual</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Ingreso mensual neto</Form.Label>
                        <Form.Control
                          type="number"
                          value={laboralData.monthlyIncome}
                          onChange={(e) => setLaboralData({ ...laboralData, monthlyIncome: e.target.value })}
                          placeholder="35000"
                        />
                        <Form.Text className="text-muted">Ingreso neto después de deducciones</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Tipo de contratación</Form.Label>
                        <Form.Select
                          value={laboralData.employmentType}
                          onChange={(e) => setLaboralData({ ...laboralData, employmentType: e.target.value })}
                        >
                          <option value="">Selecciona...</option>
                          <option value="planta">Planta / Base</option>
                          <option value="contrato">Por contrato</option>
                          <option value="temporal">Temporal</option>
                          <option value="independiente">Independiente</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </Tab>

              {/* Financial */}
              <Tab eventKey="financial" title={<><i className="bi bi-bank me-1" />Datos Financieros</>}>
                <div className="p-4">
                  <p className="text-muted small mb-3">Información bancaria y situación financiera del cliente.</p>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Banco principal</Form.Label>
                        <Form.Select
                          value={financialData.bank}
                          onChange={(e) => setFinancialData({ ...financialData, bank: e.target.value })}
                        >
                          <option value="">Selecciona...</option>
                          <option value="bbva">BBVA</option>
                          <option value="santander">Santander</option>
                          <option value="banamex">Citibanamex</option>
                          <option value="banorte">Banorte</option>
                          <option value="scotiabank">Scotiabank</option>
                          <option value="hsbc">HSBC</option>
                        </Form.Select>
                        <Form.Text className="text-muted">Banco donde recibe nómina o ingresos</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Número de cuenta</Form.Label>
                        <Form.Control
                          value={financialData.bankAccount}
                          onChange={(e) => setFinancialData({ ...financialData, bankAccount: e.target.value })}
                          placeholder="0123456789"
                        />
                        <Form.Text className="text-muted">Últimos 10 dígitos</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>¿Tiene deudas actuales?</Form.Label>
                        <Form.Select
                          value={financialData.hasDebts}
                          onChange={(e) => setFinancialData({ ...financialData, hasDebts: e.target.value })}
                        >
                          <option value="">Selecciona...</option>
                          <option value="si">Sí</option>
                          <option value="no">No</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    {financialData.hasDebts === 'si' && (
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Pago mensual de deudas</Form.Label>
                          <Form.Control
                            type="number"
                            value={financialData.monthlyDebts}
                            onChange={(e) => setFinancialData({ ...financialData, monthlyDebts: e.target.value })}
                            placeholder="5000"
                          />
                          <Form.Text className="text-muted">Suma de todos los pagos mensuales</Form.Text>
                        </Form.Group>
                      </Col>
                    )}
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>¿Cuenta con ahorros?</Form.Label>
                        <Form.Select
                          value={financialData.hasSavings}
                          onChange={(e) => setFinancialData({ ...financialData, hasSavings: e.target.value })}
                        >
                          <option value="">Selecciona...</option>
                          <option value="si">Sí</option>
                          <option value="no">No</option>
                        </Form.Select>
                        <Form.Text className="text-muted">Para enganche o gastos iniciales</Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>
              </Tab>
            </Tabs>
          </Card.Body>
          <Card.Footer className="bg-white d-flex justify-content-between">
            <Button variant="outline-secondary" onClick={onBack}>
              <i className="bi bi-arrow-left me-2" />Regresar
            </Button>
            <Button variant="primary" onClick={onNext}>
              Continuar a documentos<i className="bi bi-arrow-right ms-2" />
            </Button>
          </Card.Footer>
        </Card>
      </Container>
    </div>
  );
}

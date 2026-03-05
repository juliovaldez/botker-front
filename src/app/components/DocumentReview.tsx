import { useState, useCallback } from 'react';
import { Container, Card, Button, Badge, Alert, ProgressBar, Row, Col } from 'react-bootstrap';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';
import clsx from 'clsx';

interface DocItem {
  id: string;
  label: string;
  status: 'pendiente' | 'validado' | 'error';
  fileName?: string;
  required: boolean;
}

interface DropZoneProps {
  doc: DocItem;
  onFile: (id: string, file: File) => void;
  onRemove: (id: string) => void;
}

function DocDropZone({ doc, onFile, onRemove }: DropZoneProps) {
  const onDropAccepted = useCallback(
    (files: File[]) => {
      onFile(doc.id, files[0]);
      toast.success(`"${files[0].name}" cargado correctamente`);
    },
    [doc.id, onFile]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDropAccepted,
    accept: { 'application/pdf': [], 'image/jpeg': [], 'image/png': [] },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  });

  if (doc.status === 'validado') {
    return (
      <div className="drop-zone file-attached d-flex align-items-center justify-content-between">
        <span className="text-success fw-medium">
          <i className="bi bi-file-earmark-check me-2" />
          {doc.fileName}
        </span>
        <Button variant="outline-danger" size="sm" onClick={() => onRemove(doc.id)}>
          <i className="bi bi-x" />
        </Button>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={clsx('drop-zone', {
        'drag-active': isDragActive && !isDragReject,
        'drag-reject': isDragReject,
      })}
    >
      <input {...getInputProps()} />
      <i className="bi bi-cloud-upload fs-4 text-muted d-block mb-1" />
      {isDragActive ? (
        <span className="text-primary small">Suelta el archivo aquí…</span>
      ) : (
        <span className="text-muted small">
          Arrastra un archivo o <span className="text-primary">haz clic</span> para seleccionar
          <br />
          PDF, JPG o PNG — máx. 10 MB
        </span>
      )}
    </div>
  );
}

interface DocumentReviewProps {
  onBack: () => void;
  onNext: () => void;
}

const INITIAL_DOCS: DocItem[] = [
  { id: 'id',      label: 'Identificación oficial vigente (INE/Pasaporte)',     status: 'pendiente', required: true },
  { id: 'address', label: 'Comprobante de domicilio (no mayor a 3 meses)',      status: 'pendiente', required: true },
  { id: 'income1', label: 'Comprobante de ingresos 1 (último mes)',             status: 'pendiente', required: true },
  { id: 'income2', label: 'Comprobante de ingresos 2 (mes anterior)',           status: 'pendiente', required: true },
  { id: 'income3', label: 'Comprobante de ingresos 3 (2 meses atrás)',         status: 'pendiente', required: true },
  { id: 'bank1',   label: 'Estado de cuenta bancario 1',                       status: 'pendiente', required: true },
  { id: 'bank2',   label: 'Estado de cuenta bancario 2',                       status: 'pendiente', required: true },
  { id: 'bank3',   label: 'Estado de cuenta bancario 3',                       status: 'pendiente', required: true },
  { id: 'tax',     label: 'Declaración anual de impuestos (opcional)',          status: 'pendiente', required: false },
];

const SECTIONS = [
  { title: 'Identificación y domicilio',                  filter: (d: DocItem) => ['id', 'address'].includes(d.id) },
  { title: 'Comprobantes de ingresos (últimos 3 meses)',  filter: (d: DocItem) => d.id.startsWith('income') },
  { title: 'Estados de cuenta bancarios',                filter: (d: DocItem) => d.id.startsWith('bank') },
  { title: 'Documentos fiscales (opcional)',             filter: (d: DocItem) => d.id === 'tax' },
];

export function DocumentReview({ onBack, onNext }: DocumentReviewProps) {
  const [docs, setDocs] = useState<DocItem[]>(INITIAL_DOCS);

  const handleFile = (id: string, file: File) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, fileName: file.name, status: 'validado' } : d))
    );
  };

  const handleRemove = (id: string) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, fileName: undefined, status: 'pendiente' } : d))
    );
  };

  const validated       = docs.filter((d) => d.status === 'validado').length;
  const total           = docs.length;
  const requiredDocs    = docs.filter((d) => d.required);
  const requiredDone    = requiredDocs.filter((d) => d.status === 'validado').length;
  const progressPct     = Math.round((validated / total) * 100);
  const allRequiredDone = requiredDone >= requiredDocs.length;

  return (
    <div className="min-vh-100 bg-light">
      <div className="page-header">
        <Container fluid="xl" className="py-3">
          <div className="d-flex align-items-center gap-3">
            <Button variant="outline-secondary" size="sm" onClick={onBack}>
              <i className="bi bi-arrow-left" />
            </Button>
            <div className="flex-grow-1">
              <h1 className="fs-4 fw-semibold mb-0">Revisión y Carga Documental</h1>
              <p className="text-muted small mb-0">Sube y valida la documentación requerida</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="d-flex justify-content-between small text-muted mb-1">
              <span>Documentos completados</span>
              <span>{validated} / {total}</span>
            </div>
            <ProgressBar now={progressPct} variant="primary" style={{ height: 8 }} />
          </div>
        </Container>
      </div>

      <Container fluid="xl" className="py-4" style={{ maxWidth: 900 }}>
        {/* Stats */}
        <Row className="g-3 mb-3">
          {[
            { icon: 'bi-check-circle-fill text-success', value: validated,             label: 'Validados' },
            { icon: 'bi-clock text-warning',              value: total - validated,     label: 'Pendientes' },
            { icon: 'bi-shield-check text-primary',       value: requiredDone,          label: 'Obligatorios' },
          ].map((s) => (
            <Col key={s.label} xs={4}>
              <Card className="shadow-sm text-center py-3">
                <i className={`bi ${s.icon} fs-4 mb-1`} />
                <div className="fs-4 fw-semibold">{s.value}</div>
                <div className="text-muted small">{s.label}</div>
              </Card>
            </Col>
          ))}
        </Row>

        {!allRequiredDone && (
          <Alert variant="warning" className="d-flex gap-2 align-items-start mb-3">
            <i className="bi bi-exclamation-triangle-fill mt-1" />
            <div>
              <strong>Documentos obligatorios pendientes</strong>
              <div className="small">
                Faltan {requiredDocs.length - requiredDone} documentos obligatorios. Son requeridos para continuar.
              </div>
            </div>
          </Alert>
        )}

        <Card className="shadow-sm">
          <Card.Header className="bg-white fw-semibold">
            Documentos
            <div className="text-muted small fw-normal">PDF, JPG o PNG — máx. 10 MB por archivo</div>
          </Card.Header>
          <Card.Body className="p-4">
            {SECTIONS.map((section, idx) => (
              <div key={section.title} className={idx > 0 ? 'pt-4 mt-4 border-top' : ''}>
                <h6 className="fw-semibold text-muted text-uppercase small mb-3">{section.title}</h6>
                <Row className="g-3">
                  {docs.filter(section.filter).map((doc) => (
                    <Col key={doc.id} xs={12}>
                      <div className="d-flex align-items-start gap-2">
                        <div className="flex-grow-1">
                          <div className="small fw-medium mb-1">
                            {doc.label}
                            {doc.required && <Badge bg="secondary" className="ms-2 fw-normal">Obligatorio</Badge>}
                            {doc.status === 'validado' && <Badge bg="success" className="ms-2 fw-normal">Validado</Badge>}
                          </div>
                          <DocDropZone doc={doc} onFile={handleFile} onRemove={handleRemove} />
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            ))}
          </Card.Body>
          <Card.Footer className="bg-white d-flex justify-content-between">
            <Button variant="outline-secondary" onClick={onBack}>
              <i className="bi bi-arrow-left me-2" />Regresar
            </Button>
            <Button variant="primary" onClick={onNext} disabled={!allRequiredDone}>
              Continuar a perfilamiento<i className="bi bi-arrow-right ms-2" />
            </Button>
          </Card.Footer>
        </Card>
      </Container>
    </div>
  );
}

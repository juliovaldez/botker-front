import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Container, Row, Col, Card, Button, Form, Alert, Badge } from 'react-bootstrap';
import { useAuthStore } from '@/store/authStore';
import { LoginRequest } from '../types/auth.types';

const schema = z.object({
  email:    z.string().email('Ingresa un correo electrónico válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const DEMO_ACCOUNTS = [
  { label: 'Administrador', email: 'admin@defersoft.com',  pass: 'Admin123!',  bg: 'danger'  as const },
  { label: 'Broker',        email: 'broker@example.com',   pass: 'Broker123!', bg: 'primary' as const },
];

export default function LoginPage() {
  const { login, isLoading, error, clearError } = useAuthStore();
  const [showPass, setShowPass] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginRequest>({ resolver: zodResolver(schema) });

  const fillDemo = (email: string, pass: string) => {
    setValue('email', email);
    setValue('password', pass);
    clearError();
  };

  const onSubmit = async (data: LoginRequest) => {
    await login(data);
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #084298 100%)' }}
    >
      {/* Header bar */}
      <div className="d-flex align-items-center px-4 py-3">
        <i className="bi bi-house-door-fill text-white fs-4 me-2" />
        <span className="text-white fw-semibold fs-5">Gestión de Créditos Hipotecarios</span>
      </div>

      {/* Center card */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center px-3 pb-4">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} sm={9} md={7} lg={5} xl={4}>

              {/* Brand */}
              <div className="text-center mb-4">
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white shadow mb-3"
                  style={{ width: 72, height: 72 }}
                >
                  <i className="bi bi-building-fill-check text-primary" style={{ fontSize: '2rem' }} />
                </div>
                <h1 className="text-white fs-3 fw-semibold mb-1">Iniciar sesión</h1>
                <p className="text-white text-opacity-75 small mb-0">
                  Accede a tu panel de asesores hipotecarios
                </p>
              </div>

              {/* Card */}
              <Card className="shadow-lg border-0 rounded-4">
                <Card.Body className="p-4 p-md-5">

                  {error && (
                    <Alert variant="danger" dismissible onClose={clearError} className="py-2">
                      <i className="bi bi-exclamation-triangle-fill me-2" />
                      {error}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-medium small">
                        <i className="bi bi-envelope me-1 text-muted" />Correo electrónico
                      </Form.Label>
                      <Form.Control
                        {...register('email')}
                        type="email"
                        placeholder="correo@empresa.com"
                        isInvalid={!!errors.email}
                        disabled={isLoading}
                        autoFocus
                        className="py-2"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-medium small">
                        <i className="bi bi-lock me-1 text-muted" />Contraseña
                      </Form.Label>
                      <div className="input-group">
                        <Form.Control
                          {...register('password')}
                          type={showPass ? 'text' : 'password'}
                          placeholder="••••••••"
                          isInvalid={!!errors.password}
                          disabled={isLoading}
                          className="py-2"
                        />
                        <Button
                          variant="outline-secondary"
                          tabIndex={-1}
                          onClick={() => setShowPass((v) => !v)}
                          title={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        >
                          <i className={`bi bi-eye${showPass ? '-slash' : ''}`} />
                        </Button>
                        <Form.Control.Feedback type="invalid">
                          {errors.password?.message}
                        </Form.Control.Feedback>
                      </div>
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100 py-2 fw-semibold"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Iniciando sesión…
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2" />
                          Iniciar sesión
                        </>
                      )}
                    </Button>
                  </Form>

                  {/* Demo accounts */}
                  <div className="mt-4 pt-3 border-top">
                    <p className="text-muted small text-center mb-2">Cuentas de prueba</p>
                    <div className="d-flex gap-2">
                      {DEMO_ACCOUNTS.map((acc) => (
                        <button
                          key={acc.label}
                          type="button"
                          className="btn btn-outline-secondary btn-sm flex-fill py-2"
                          onClick={() => fillDemo(acc.email, acc.pass)}
                          disabled={isLoading}
                        >
                          <Badge bg={acc.bg} className="me-1 fw-normal">{acc.label}</Badge>
                          <br />
                          <span className="text-muted" style={{ fontSize: '0.7rem' }}>{acc.email}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </Card.Body>
              </Card>

              <p className="text-center text-white text-opacity-50 small mt-3">
                © {new Date().getFullYear()} Defersoft. Todos los derechos reservados.
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

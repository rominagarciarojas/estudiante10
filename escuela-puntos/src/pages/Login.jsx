import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; 
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Login = () => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      await login(usuario, password);
      navigate('/');
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <Row className="w-100 justify-content-center text-align-center">
        <Col xs={12} sm={10} md={6} lg={5}>
          <Card className="shadow">
            <Card.Body>
              <h2 className="text-center text-primary mb-4">Iniciar Sesión</h2>
              <Form onSubmit={manejarLogin}>
                <Form.Group className="mb-3" controlId="formUsuario">
                  <Form.Control
                    type="text"
                    placeholder="Usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formPassword">
                  <Form.Control
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary" type="submit">
                    Ingresar
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
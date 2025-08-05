
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import React, { useState } from 'react';
import { useAuth } from './../context/AuthContext'; 

function Footer() {
  const currentYear = new Date().getFullYear();
  const { isAuthenticated } = useAuth(); 

  const [formData, setFormData] = useState({
    telefono: '',
    email: '',
    mensaje: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sugerencia enviada:', formData);
    alert('¡Gracias por tu sugerencia!');
    setFormData({
      telefono: '',
      email: '',
      mensaje: ''
    });
  };

  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <Row className="justify-content-center">

          {isAuthenticated && ( 
            <Col xs={12} md={6} className="mb-4 mb-md-0">
              <h5 className="text-center talento mb-3">Si sos docente y querés hacer una sugerencia ingresá aquí:</h5>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-2" controlId="formTelefonoDocente">
                      <Form.Label className="talento">Teléfono</Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="Ingresá tu teléfono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-2" controlId="formEmailDocente">
                      <Form.Label className="talento">Correo Electrónico</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Ingresá tu correo electrónico"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3" controlId="formMensajeDocente">
                  <Form.Label className="talento">Mensaje</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Escribe tu sugerencia aquí..."
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="outline-light" type="submit">
                    Enviar Sugerencia
                  </Button>
                </div>
              </Form>
            </Col>
          )}

          <Col xs={12} md={isAuthenticated ? 6 : 12} className="text-center d-flex flex-column justify-content-center align-items-center">
            <p className="mb-3 mt-3 mt-md-0">&copy; {currentYear} de <span className="talento" >Romina Garcia Rojas </span>para Talento Tech </p>
            <p>Hecho con ❤ por la educación</p>
            <div className="d-flex justify-content-center gap-3">
              <a href="https://www.instagram.com/rominagarciarojas/" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/rominagarciarojas/" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <FaLinkedinIn />
              </a>
              <a href="mailto:rominagarciarojas@gmail.com" className="text-white fs-4">
                <MdEmail />
              </a>
              <a href="https://github.com/rominagarciarojas" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <FaGithub />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;

import { Container, Row, Col } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';

function Header() {
  return (
    <header className="bg-white py-2 border-bottom shadow-sm">
        <Helmet>
          <title>Estudiante 10! - Porque cada buena acción ¡cuenta!</title>
          <meta name="description" content="Gana puntos con buenas acciones en la escuela y canjéalos por increíbles premios. ¡Ser buen alumno tiene recompensa!" />
          <meta name="keywords" content="escuela, puntos, premios, bienestar, salud, hábitos, recompensas" />
          <meta name="author" content="Colegio XXX" />
          <meta property="og:title" content="Estudiante 10!" />
          <meta property="og:description" content="Gana puntos con buenas acciones en la escuela y canjéalos por increíbles premios. ¡Ser buen alumno tiene recompensa!" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://sweet-lokum-4e5a02.netlify.app/login" /> 
      </Helmet>
      <Container className="mx-3">
        <Row className="align-items-start">

          <Col className="text-start">
            <h1 className="text-primary m-0">Estudiante <span className="talento2">10!</span></h1>
          </Col>
        </Row>
      </Container>
    </header>
  );
}

export default Header;


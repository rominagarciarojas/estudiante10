
import { Routes, Route } from 'react-router-dom';
import { Container, Row, Col, Image } from 'react-bootstrap';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Premios from './pages/Premios';
import Carrito from './pages/Carrito';
import saltar from './assets/saltando3.jpg';
import PremioDetalle from './components/PremioDetalle';
import RutaProtegida from './components/RutaProtegida';
import Login from './pages/Login';

function App() {
  return (

    <div className="d-flex flex-column max-vh-100">
      <Header /> 
      <Navbar />

      <Container fluid className="flex-grow-1 ">
        <Row>

          <Col md={3} className="d-flex flex-column align-items-center justify-content-center mb-4 mb-md-0">
            <Image src={saltar} alt="niños felices" fluid rounded className="mb-3" />
            <p className="text-center text-secondary fs-5">
              Porque cada buena acción <br />
              <span className="fw-bold talento2 text-primary">¡cuenta!</span>
            </p>
          </Col>


          <Col md={9} className="bg-light">
            <main>

              <Routes>

                <Route path="/login" element={<Login />} />


                <Route
                  path="/*" 
                  element={
                    <RutaProtegida>

                      <Routes>
                        <Route path="/" element={<Inicio />} />
                        <Route path="/premios" element={<Premios />} />
                        <Route path="/premios/:id" element={<PremioDetalle />} />
                        <Route path="/carrito" element={<Carrito />} />

                      </Routes>
                    </RutaProtegida>
                  }
                />
              </Routes>
            </main>
          </Col>
        </Row>
      </Container>
      <Footer /> 
    </div>
  );
}

export default App;
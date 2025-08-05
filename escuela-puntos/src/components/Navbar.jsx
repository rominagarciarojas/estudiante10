import { Link } from 'react-router-dom';
import { usePoints } from '../context/PointsContext';
import { useAuth } from '../context/AuthContext';
import { Navbar, Nav, Container, Badge, Button} from 'react-bootstrap';
import { FaCartArrowDown } from "react-icons/fa";


function NavigationBar() {
  const { puntos } = usePoints();
  const { isAuthenticated, logout, userRole } = useAuth();

  return (
    <Navbar bg="primary" variant="light" expand="lg" className="px-3">
      <Container fluid>
        <Nav.Link className="text-white linkHover" as={Link} to="/">Inicio</Nav.Link>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} className="text-white linkHover" to="/premios">Premios</Nav.Link>
            
            <Nav.Link as={Link} to="/carrito" className="text-white linkHover position-relative">
        Puntos acumulados <FaCartArrowDown />
        {isAuthenticated && puntos > 0 && (
          <Badge bg="danger" pill className="position-absolute top-1 start-100 translate-middle">
            {puntos}
          </Badge>
        )}
      </Nav.Link>
            
          </Nav>

          <Nav className="ms-auto align-items-center">
            {isAuthenticated ? (
              <>
                <Navbar.Text className="text-white me-3 ">
                  Bienvenido/a {userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : 'Invitado'}
                </Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={logout}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Button variant="outline-light" size="sm" as={Link} to="/login">
                Ingresar
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
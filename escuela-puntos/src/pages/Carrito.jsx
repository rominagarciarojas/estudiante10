
import { usePoints } from '../context/PointsContext';
import { Link } from 'react-router-dom';
import { Container, Button, ListGroup } from 'react-bootstrap';

function Carrito() {
  const { puntos, carrito, reiniciarTodo, removerPremio } = usePoints();

  return (
    <Container className="mt-4 min-vh-100">
      <h2 className="text-center talento2 text-primary mb-4">Carrito de Premios</h2>
      <p className="text-center fw-semibold">Puntos acumulados: <span className="text-success">{puntos}</span></p>

      {carrito.length === 0 ? (
        <p className="text-center text-muted">No has canjeado ningún premio aún.</p>
      ) : (
        <ListGroup className="mb-4">
          {carrito.map((premio, index) => (
            <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
              <div>
                <strong>{premio.nombre}</strong> - {premio.costo} puntos
              </div>
              <div className="d-flex gap-2">
                <Link to={`/premios/${premio.id}`}>
                  <Button variant="info" size="sm">Ver detalle</Button>
                </Link>
                <Button variant="danger" size="sm" onClick={() => removerPremio(premio)}>
                  Quitar
                </Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}

      <div className="text-center">
        <Button variant="danger" onClick={reiniciarTodo}>
          Vaciar todo 🗑️
        </Button>
      </div>
    </Container>
  );
}

export default Carrito;

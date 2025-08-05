
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Container, Card, Button, Spinner } from 'react-bootstrap';

const MOCK_API_PRIZES_URL = 'https://6828af166075e87073a49ede.mockapi.io/premios';

function PremioDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [premio, setPremio] = useState(null);

  useEffect(() => {
    fetch(`${MOCK_API_PRIZES_URL}/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setPremio({ ...data, costo: parseInt(data.costo, 10) });
      })
      .catch(err => {
        console.error('Error al cargar detalle del premio:', err);
        setPremio(null);
      });
  }, [id]);

  if (!premio) {
    return (
      <Container className="text-center my-5" >
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Cargando detalle...</p>
      </Container>
    );
  }

  return (
    <Container  style={{ maxWidth: '500px', marginTop: '2rem', marginBottom: '2rem'  }}>
      <Card className="text-center shadow-sm">
        <Card.Img
          variant="top"
          src={premio.imagen}
          alt={premio.nombre}
          style={{ borderRadius: '10px', maxHeight: '300px', objectFit: 'cover' }}
        />
        <Card.Body>
          <Card.Title>{premio.nombre}</Card.Title>
          <Card.Text>
            <strong>Valor:</strong> {premio.costo} puntos
          </Card.Text>
          <Card.Text>
            <strong>Descripción:</strong> {premio.descripcion || `Este es un premio especial llamado ${premio.nombre}.`}
          </Card.Text>
          <Button variant="primary" onClick={() => navigate('/premios')}>
            Volver a Premios
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default PremioDetalle;

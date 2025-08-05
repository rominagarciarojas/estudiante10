
import { usePoints } from '../context/PointsContext';
import { useState, useEffect, useCallback, useMemo } from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Form, Spinner } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import SearchBar from '../components/SearchBar';
import Paginacion from '../components/Paginacion'; 

const MOCK_API_PRIZES_URL = 'https://6828af166075e87073a49ede.mockapi.io/premios';

function Premios() {
  const { puntos, canjearPremio: canjear } = usePoints();
  const { userRole } = useAuth();
  const [premios, setPremios] = useState([]);
  const [newPremio, setNewPremio] = useState({
    nombre: '',
    costo: '',
    imagen: '',
  });
  const [editingPremio, setEditingPremio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 

  const fetchPremios = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(MOCK_API_PRIZES_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      const formattedData = data.map(premio => ({
        ...premio,
        costo: parseInt(premio.costo, 10)
      }));
      setPremios(formattedData);
    } catch (err) {
      console.error('Error al cargar premios desde MockAPI.io:', err);
      setError(err);
      Swal.fire({
        icon: 'error',
        title: 'Error de carga',
        text: 'No se pudieron cargar los premios. Intenta de nuevo más tarde.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPremios();
  }, [fetchPremios]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingPremio) {
      setEditingPremio(prev => ({ ...prev, [name]: value }));
    } else {
      setNewPremio(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmitNewPremio = async (e) => {
    e.preventDefault();
    if (!newPremio.nombre || !newPremio.costo || !newPremio.imagen) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Por favor, completa todos los campos para el nuevo premio.' });
      return;
    }
    const costoNumerico = parseInt(newPremio.costo, 10);
    if (isNaN(costoNumerico) || costoNumerico <= 0) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'El costo debe ser un número positivo.' });
      return;
    }
    const premioParaEnviar = { nombre: newPremio.nombre, costo: costoNumerico, imagen: newPremio.imagen };
    try {
      const res = await fetch(MOCK_API_PRIZES_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(premioParaEnviar),
      });
      if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
      const addedPremio = await res.json();
      setPremios(prevPremios => [...prevPremios, { ...addedPremio, costo: parseInt(addedPremio.costo, 10) }]);
      Swal.fire({ icon: 'success', title: '¡Premio Agregado!', text: `El premio "${addedPremio.nombre}" ha sido agregado exitosamente.`, });
      setNewPremio({ nombre: '', costo: '', imagen: '' });
      setCurrentPage(1); // Resetear a la primera página después de agregar
    } catch (err) {
      console.error('Error al agregar nuevo premio:', err);
      Swal.fire({ icon: 'error', title: 'Error al agregar', text: 'No se pudo agregar el premio. Intenta de nuevo más tarde.', });
    }
  };

  const handleEditClick = (premio) => {
    setEditingPremio({ ...premio });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitEditPremio = async (e) => {
    e.preventDefault();
    if (!editingPremio || !editingPremio.nombre || !editingPremio.costo || !editingPremio.imagen) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Por favor, completa todos los campos para el premio a editar.', });
      return;
    }
    const costoNumerico = parseInt(editingPremio.costo, 10);
    if (isNaN(costoNumerico) || costoNumerico <= 0) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'El costo debe ser un número positivo.', });
      return;
    }
    try {
      const res = await fetch(`${MOCK_API_PRIZES_URL}/${editingPremio.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...editingPremio, costo: costoNumerico }),
      });
      if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
      const updatedPremio = await res.json();
      setPremios(prevPremios =>
        prevPremios.map(p => (p.id === updatedPremio.id ? { ...updatedPremio, costo: parseInt(updatedPremio.costo, 10) } : p))
      );
      Swal.fire({ icon: 'success', title: '¡Premio Actualizado!', text: `El premio "${updatedPremio.nombre}" ha sido actualizado exitosamente.`, });
      setEditingPremio(null);
      setCurrentPage(1); 
    } catch (err) {
      console.error('Error al actualizar premio:', err);
      Swal.fire({ icon: 'error', title: 'Error al actualizar', text: 'No se pudo actualizar el premio. Intenta de nuevo más tarde.', });
    }
  };

  const handleDeletePremio = async (id, nombre) => {
    Swal.fire({
      title: '¿Estás seguro?', text: `¡No podrás revertir la eliminación de "${nombre}"!`, icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`${MOCK_API_PRIZES_URL}/${id}`, { method: 'DELETE' });
          if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
          setPremios(prevPremios => prevPremios.filter(p => p.id !== id));
          Swal.fire('¡Eliminado!', `El premio "${nombre}" ha sido eliminado.`, 'success');
          setCurrentPage(1);
        } catch (err) {
          console.error('Error al eliminar premio:', err);
          Swal.fire({ icon: 'error', title: 'Error al eliminar', text: 'No se pudo eliminar el premio. Intenta de nuevo más tarde.', });
        }
      }
    });
  };

  const handleCanjearPremio = (premio) => {
    if (puntos >= premio.costo) {
      canjear(premio);
      Swal.fire({ title: '¡Felicitaciones!', text: `Canjeaste: ${premio.nombre} 🎉`, icon: 'success', confirmButtonText: 'Aceptar' });
    } else {
      Swal.fire({ title: '¡Ups!', text: 'No tienes suficientes puntos para este premio 😢', icon: 'error', confirmButtonText: 'Entendido' });
    }
  };


  const filteredPremios = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return premios.filter(premio =>
      premio.nombre.toLowerCase().includes(lowercasedSearchTerm)
    );
  }, [premios, searchTerm]);


  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPremios.slice(indexOfFirstItem, indexOfLastItem);


  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Opcional: desplazar al principio de la página
  };


  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);


  if (loading && premios.length === 0) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Cargando premios...</p>
      </Container>
    );
  }

  if (error && premios.length === 0) {
    return (
      <Container className="text-center my-5">
        <p className="text-danger">No se pudieron cargar los premios. Por favor, intente de nuevo más tarde.</p>
      </Container>
    );
  }

  return (
    <Container className="py-4 bg-light">
      <Helmet>
        <title>Canjea tus Puntos - Premios Disponibles | Mi App de Puntos</title>
        <meta name="description" content="Descubre y canjea los increíbles premios disponibles en nuestra tienda de puntos. ¡Convierte tus esfuerzos en recompensas!" />
        <meta name="keywords" content="premios, canjear puntos, tienda de recompensas, premios de bienestar" />
      </Helmet>

      <h2 className="text-center mb-4 talento2 text-success">Premios disponibles para canjear</h2>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClearSearch={() => setSearchTerm('')}
        placeholder="Buscar premios por nombre..."
      />

      {userRole === 'admin' && (
        <div className="mb-5">
          <h4 className="text-center text-secondary mb-3">
            {editingPremio ? 'Editar Premio Existente' : 'Agregar Nuevo Premio'}
          </h4>
          <Form
            onSubmit={editingPremio ? handleSubmitEditPremio : handleSubmitNewPremio}
            className="mx-auto"
            style={{ maxWidth: '500px' }}
          >
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="nombre"
                placeholder="Nombre del premio"
                value={editingPremio ? editingPremio.nombre : newPremio.nombre}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Control
                type="number"
                name="costo"
                placeholder="Costo en puntos"
                min="1"
                value={editingPremio ? editingPremio.costo : newPremio.costo}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="imagen"
                placeholder="URL de la imagen"
                value={editingPremio ? editingPremio.imagen : newPremio.imagen}
                onChange={handleChange}
              />
            </Form.Group>
            <div className="d-grid gap-2">
              <Button type="submit" variant="primary">
                {editingPremio ? 'Guardar Cambios' : 'Agregar Premio'}
              </Button>
              {editingPremio && (
                <Button variant="secondary" onClick={() => setEditingPremio(null)}>
                  Cancelar Edición
                </Button>
              )}
            </div>
          </Form>
        </div>
      )}


      <Row xs={1} sm={2} md={3} lg={4} className="g-4 bg-light">
        {currentItems.length > 0 ? (
          currentItems.map(premio => (
            <Col key={premio.id}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src={premio.imagen} alt={premio.nombre} style={{ height: '180px', objectFit: 'cover' }} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-center">{premio.nombre}</Card.Title>
                  <Card.Text className="text-center">Valor: {premio.costo} puntos</Card.Text>
                  <Button
                    variant="success"
                    className="mb-2"
                    onClick={() => handleCanjearPremio(premio)}
                  >
                    Canjear
                  </Button>
                  <Link to={`/premios/${premio.id}`} className="mb-2">
                    <Button variant="info" className="w-100">
                      Ver detalle
                    </Button>
                  </Link>
                  {userRole === 'admin' && (
                    <div className="d-flex justify-content-center mt-auto">
                      <Button className="mx-2"
                        size="sm"
                        variant="outline-success"
                        onClick={() => handleEditClick(premio)}
                      >
                        Editar
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDeletePremio(premio.id, premio.nombre)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col xs={12} className="text-center">
            <p className="text-muted">No se encontraron premios.</p>
          </Col>
        )}
      </Row>
  


      <Paginacion
        totalItems={filteredPremios.length} 
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />

    </Container>
  );
}

export default Premios;
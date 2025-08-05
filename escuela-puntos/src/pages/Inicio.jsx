
import { usePoints } from '../context/PointsContext';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState, useCallback, useMemo } from 'react';
import Swal from 'sweetalert2';
import { Container, Row, Col, Card, Button, Form, Spinner } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import SearchBar from '../components/SearchBar';
import Paginacion from '../components/Paginacion'; 

const MOCK_API_ACTIONS_URL = 'https://6828af166075e87073a49ede.mockapi.io/acciones';

function Inicio() {
  const { sumarPuntos } = usePoints();
  const { userRole } = useAuth();
  const [acciones, setAcciones] = useState([]);
  const [newAction, setNewAction] = useState({
    nombre: '',
    puntos: '',
    imagen: '',
  });
  const [editingAction, setEditingAction] = useState(null);
  const [lastClickedActionId, setLastClickedActionId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 

  const fetchAcciones = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(MOCK_API_ACTIONS_URL);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      const formattedData = data.map(action => ({
        ...action,
        puntos: parseInt(action.puntos, 10)
      }));
      setAcciones(formattedData);
    } catch (err) {
      console.error('Error al cargar acciones desde MockAPI.io:', err);
      setError(err);
      Swal.fire({
        icon: 'error',
        title: 'Error de carga',
        text: 'No se pudieron cargar las acciones. Intenta de nuevo más tarde.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAcciones();
  }, [fetchAcciones]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingAction) {
      setEditingAction(prev => ({ ...prev, [name]: value }));
    } else {
      setNewAction(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmitNewAction = async (e) => {
    e.preventDefault();
    if (!newAction.nombre || !newAction.puntos || !newAction.imagen) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Por favor, completa todos los campos para la nueva acción.' });
      return;
    }
    const puntosNumericos = parseInt(newAction.puntos, 10);
    if (isNaN(puntosNumericos) || puntosNumericos <= 0) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Los puntos deben ser un número positivo.' });
      return;
    }
    const accionParaEnviar = { nombre: newAction.nombre, puntos: puntosNumericos, imagen: newAction.imagen };
    try {
      const res = await fetch(MOCK_API_ACTIONS_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(accionParaEnviar),
      });
      if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
      const addedAction = await res.json();
      setAcciones(prevAcciones => [...prevAcciones, { ...addedAction, puntos: parseInt(addedAction.puntos, 10) }]);
      Swal.fire({ icon: 'success', title: '¡Acción Agregada!', text: `La acción "${addedAction.nombre}" ha sido agregada exitosamente y persistirá.`, });
      setNewAction({ nombre: '', puntos: '', imagen: '' });
      setCurrentPage(1); 
    } catch (err) {
      console.error('Error al agregar nueva acción:', err);
      Swal.fire({ icon: 'error', title: 'Error al agregar', text: 'No se pudo agregar la acción. Intenta de nuevo más tarde.', });
    }
  };

  const handleEditClick = (accion) => {
    setEditingAction({ ...accion });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitEditAction = async (e) => {
    e.preventDefault();
    if (!editingAction || !editingAction.nombre || !editingAction.puntos || !editingAction.imagen) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Por favor, completa todos los campos para la acción a editar.', });
      return;
    }
    const puntosNumericos = parseInt(editingAction.puntos, 10);
    if (isNaN(puntosNumericos) || puntosNumericos <= 0) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Los puntos deben ser un número positivo.', });
      return;
    }
    try {
      const res = await fetch(`${MOCK_API_ACTIONS_URL}/${editingAction.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...editingAction, puntos: puntosNumericos }),
      });
      if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
      const updatedAction = await res.json();
      setAcciones(prevAcciones =>
        prevAcciones.map(acc => (acc.id === updatedAction.id ? { ...updatedAction, puntos: parseInt(updatedAction.puntos, 10) } : acc))
      );
      Swal.fire({ icon: 'success', title: '¡Acción Actualizada!', text: `La acción "${updatedAction.nombre}" ha sido actualizada exitosamente.`, });
      setEditingAction(null);
      setCurrentPage(1); 
    } catch (err) {
      console.error('Error al actualizar acción:', err);
      Swal.fire({ icon: 'error', title: 'Error al actualizar', text: 'No se pudo actualizar la acción. Intenta de nuevo más tarde.', });
    }
  };

  const handleDeleteAction = async (id, nombre) => {
    Swal.fire({
      title: '¿Estás seguro?', text: `¡No podrás revertir la eliminación de "${nombre}"!`, icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`${MOCK_API_ACTIONS_URL}/${id}`, { method: 'DELETE' });
          if (!res.ok) { throw new Error(`HTTP error! status: ${res.status}`); }
          setAcciones(prevAcciones => prevAcciones.filter(acc => acc.id !== id));
          Swal.fire('¡Eliminada!', `La acción "${nombre}" ha sido eliminada.`, 'success');
          setCurrentPage(1); // Resetear a la primera página después de eliminar
        } catch (err) {
          console.error('Error al eliminar acción:', err);
          Swal.fire({ icon: 'error', title: 'Error al eliminar', text: 'No se pudo eliminar la acción. Intenta de nuevo más tarde.', });
        }
      }
    });
  };

  const handleAddPoints = (accion) => {
    sumarPuntos(accion.puntos);
    setLastClickedActionId(accion.id);

    Swal.fire({
      title: '¡Puntos Agregados!', text: `Has ganado ${accion.puntos} puntos por "${accion.nombre}"`,
      icon: 'success', timer: 1500, showConfirmButton: false
    }).then(() => {
      setLastClickedActionId(null);
    });
  };


  const filteredAcciones = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return acciones.filter(accion =>
      accion.nombre.toLowerCase().includes(lowercasedSearchTerm)
    );
  }, [acciones, searchTerm]);


  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAcciones.slice(indexOfFirstItem, indexOfLastItem);


  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };


  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, acciones]); // Dependencia 'acciones' añadida para resetear al agregar/editar/eliminar


  if (loading && acciones.length === 0) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Cargando acciones...</p>
      </Container>
    );
  }

  if (error && acciones.length === 0) {
    return (
      <Container className="text-center my-5">
        <p className="text-danger">No se pudieron cargar las acciones. Por favor, intente de nuevo más tarde.</p>
      </Container>
    );
  }

  return (
    <Container className="py-4 bg-light">
      <Helmet>
        <title>Gana Puntos por Hábitos Saludables | Mi App de Puntos</title>
        <meta name="description" content="Bienvenido a Mi App de Puntos. Convierte tus hábitos saludables en recompensas. ¡Empieza a ganar puntos hoy!" />
        <meta name="keywords" content="hábitos saludables, app de puntos, bienestar, recompensas, vida sana" />
      </Helmet>

      <h2 className="text-center talento2 mb-4 text-primary">Buenas acciones de los estudiantes</h2>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClearSearch={() => setSearchTerm('')}
        placeholder="Buscar acciones por nombre..."
      />

      {userRole === 'admin' && (
        <div className="mb-5">
          <h4 className="text-center text-secondary mb-3">
            {editingAction ? 'Editar acción existente' : 'Agregar nueva acción'}
          </h4>

          <Form
            onSubmit={editingAction ? handleSubmitEditAction : handleSubmitNewAction}
            className="mx-auto"
            style={{ maxWidth: '500px' }}
          >
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="nombre"
                placeholder="Nombre de la acción"
                value={editingAction ? editingAction.nombre : newAction.nombre}
                onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="number"
                name="puntos"
                placeholder="Puntos que otorga"
                value={editingAction ? editingAction.puntos : newAction.puntos}
                onChange={handleChange}
                min="1" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                name="imagen"
                placeholder="URL de la imagen"
                value={editingAction ? editingAction.imagen : newAction.imagen}
                onChange={handleChange} />
            </Form.Group>

            <div className="d-grid gap-2">
              <Button variant="primary" type="submit">
                {editingAction ? 'Guardar cambios' : 'Agregar acción'}
              </Button>

              {editingAction && (
                <Button
                  variant="secondary"
                  onClick={() => setEditingAction(null)}
                >
                  Cancelar edición
                </Button>
              )}
            </div>
          </Form>
        </div>
      )}


      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {currentItems.length > 0 ? (
          currentItems.map(accion => (
            <Col key={accion.id}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={accion.imagen}
                  alt={accion.nombre}
                  style={{ height: '180px', objectFit: 'cover' }} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-center">{accion.nombre}</Card.Title>
                  <Card.Text className="text-center">{accion.puntos} puntos</Card.Text>

                  <Button
                    onClick={() => handleAddPoints(accion)}
                    className="mb-2"
                    style={{
                      backgroundColor: accion.id === lastClickedActionId ? '#28a745' : '#234271',
                    }}
                  >
                    Agregar
                  </Button>

                  {userRole === 'admin' && (
                    <div className="d-flex gap-2 justify-content-center">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleEditClick(accion)}
                      >
                        Editar
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteAction(accion.id, accion.nombre)}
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
            <p className="text-muted">No se encontraron acciones.</p>
          </Col>
        )}
      </Row>



      <Paginacion
        totalItems={filteredAcciones.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />

    </Container>
  );
}

export default Inicio;

import { createContext, useState, useContext, useEffect } from 'react';

const PointsContext = createContext();

export const PointsProvider = ({ children }) => {
  const getCurrentUserId = () => localStorage.getItem('userRole');

  const getInitialState = (userId) => {
    if (!userId) return { puntos: 0, carrito: [] };

    try {
      const storedPuntos = localStorage.getItem(`puntos_${userId}`);
      const storedCarrito = localStorage.getItem(`carrito_${userId}`);
      return {
        puntos: storedPuntos ? parseInt(storedPuntos, 10) : 0,
        carrito: storedCarrito ? JSON.parse(storedCarrito) : [],
      };
    } catch (error) {
      console.error("Error al parsear datos de localStorage para el usuario", userId, ":", error);
      return { puntos: 0, carrito: [] };
    }
  };

  const [state, setState] = useState(() => getInitialState(getCurrentUserId()));

  useEffect(() => {
    const handleStorageChange = () => {
      const userId = getCurrentUserId();
      const { puntos, carrito } = getInitialState(userId);
      setState({ puntos, carrito });
    };


    window.addEventListener('storage', handleStorageChange);


    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []); 


  useEffect(() => {
    const userId = getCurrentUserId(); 
    if (userId) { 
      localStorage.setItem(`puntos_${userId}`, state.puntos.toString());
      localStorage.setItem(`carrito_${userId}`, JSON.stringify(state.carrito));
    }
  }, [state.puntos, state.carrito]); 



  const reiniciarTodo = () => {
    setState({ puntos: 0, carrito: [] }); 
    const userId = getCurrentUserId(); 
    if (userId) { 
      localStorage.removeItem(`puntos_${userId}`);
      localStorage.removeItem(`carrito_${userId}`);
    }
  };

  const sumarPuntos = (cantidad) => {
    setState(prevState => ({ ...prevState, puntos: prevState.puntos + cantidad }));
  };

  const canjearPremio = (premio) => {
    if (state.puntos >= premio.costo) {
      setState(prevState => ({
        puntos: prevState.puntos - premio.costo,
        carrito: [...prevState.carrito, premio],
      }));
    }
  };

  const removerPremio = (premioARemover) => {
    const indexToRemove = state.carrito.findIndex(p => p.id === premioARemover.id);

    if (indexToRemove !== -1) {
      const nuevoCarrito = [...state.carrito];
      nuevoCarrito.splice(indexToRemove, 1);
      setState(prevState => ({
        puntos: prevState.puntos + premioARemover.costo,
        carrito: nuevoCarrito,
      }));
    } else {
      console.warn("Intento de remover un premio que no se encuentra en el carrito.");
    }
  };

  return (
    <PointsContext.Provider value={{
        puntos: state.puntos,
        sumarPuntos,
        carrito: state.carrito,
        canjearPremio,
        reiniciarTodo,
        removerPremio,
      }}>
      {children}
    </PointsContext.Provider>
  );
};

export const usePoints = () => useContext(PointsContext);
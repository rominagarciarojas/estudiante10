
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('autenticado') === 'true';
  });
  const [authToken, setAuthToken] = useState(() => {
    return localStorage.getItem('authToken') || null;
  });

  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole') || null;
  });

  const login = async (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let role = null;
        let simulatedToken = null;
        let success = false;

        if (username === 'admin' && password === '1234') {
          role = 'admin';
          simulatedToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJhZG1pbiIsImlhdCI6MTY3ODg4NjQwMCwiZXhwIjoxNjc4ODkwMDAwfQ.simulated_jwt_token_for_admin';
          success = true;
        } else if (username === 'user' && password === '123') {
          role = 'user';
          simulatedToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyIiwiaWF0IjoxNjc4ODg2NDAwLCJleHA6MTY3ODg5MDYwMH0.simulated_jwt_token_for_user';
          success = true;
        }

        if (success) {
          localStorage.setItem('autenticado', 'true');
          localStorage.setItem('authToken', simulatedToken);
          localStorage.setItem('userRole', role); 
          setIsAuthenticated(true);
          setAuthToken(simulatedToken);
          setUserRole(role);
          resolve({ success: true });
        } else {
          Swal.fire({
            title: '¡Error!',
            text: 'Credenciales incorrectas. Por favor, intente de nuevo.',
            icon: 'error',
            confirmButtonText: 'Entendido',
          });
          reject(new Error('Credenciales incorrectas'));
        }
      }, 500);
    });
  };

  const logout = () => {
    localStorage.removeItem('autenticado');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole'); 

    setIsAuthenticated(false);
    setAuthToken(null);
    setUserRole(null);
    navigate('/login');
  };

  useEffect(() => {

    const handleStorageChange = () => {
      const authStatus = localStorage.getItem('autenticado') === 'true';
      const token = localStorage.getItem('authToken');
      const role = localStorage.getItem('userRole');
      setIsAuthenticated(authStatus);
      setAuthToken(token);
      setUserRole(role);

    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []); 

  return (
    <AuthContext.Provider value={{ isAuthenticated, authToken, userRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
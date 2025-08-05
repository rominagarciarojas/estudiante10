


import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from'react-router-dom'
import App from './App.jsx'
import { PointsProvider } from'./context/PointsContext.jsx' 
import { AuthProvider } from'./context/AuthContext.jsx'    
import'./index.css'
import'../src/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { HelmetProvider } from 'react-helmet-async';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      <BrowserRouter>
          <HelmetProvider>
            <AuthProvider>
              <PointsProvider>
                <App />
              </PointsProvider>
            </AuthProvider>
          </HelmetProvider>
      </BrowserRouter>
  </React.StrictMode>,
)


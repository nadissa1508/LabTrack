import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import Home from './pages/Home';
import ColaboradorHome from './pages/Colaborador';
import EstudianteHome from './pages/Estudiante';
import VisitanteHome from './pages/Visitante';
import AdminHome from './pages/Admin';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public route */}
          <Route path="/" element={<Home />} />

          {/* Colaborador route */}
          <Route
            path="/colaborador"
            element={
              <ProtectedRoute requiredProfile="colaborador">
                <ColaboradorHome />
              </ProtectedRoute>
            }
          />

          {/* Estudiante route */}
          <Route
            path="/estudiante"
            element={
              <ProtectedRoute requiredProfile="estudiante">
                <EstudianteHome />
              </ProtectedRoute>
            }
          />

          {/* Visitante route */}
          <Route
            path="/visitante"
            element={
              <ProtectedRoute requiredProfile="visitante">
                <VisitanteHome />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredProfile="admin">
                <AdminHome />
              </ProtectedRoute>
            }
          />

          {/* Admin sub-routes (coming soon) */}
          <Route path="/admin/proyectos" element={<div>Proyectos - Coming soon</div>} />
          <Route path="/admin/usuarios" element={<div>Usuarios - Coming soon</div>} />
          <Route path="/admin/reportes" element={<div>Reportes - Coming soon</div>} />
        </Routes>

        <Toaster position="top-right" />
      </AuthProvider>
    </Router>
  );
}

export default App;


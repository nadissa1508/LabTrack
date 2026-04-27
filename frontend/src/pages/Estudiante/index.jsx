import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const EstudianteHome = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-teal-600 text-white p-4 shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">LabTrack - Estudiante</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-teal-700 hover:bg-teal-800 rounded transition-colors"
          >
            Salir
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Registro de Participación en Proyectos
          </h2>
          <p className="text-gray-600 mb-6">
            Esta sección estará disponible en la Fase 4
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button className="p-6 bg-teal-100 border-2 border-teal-500 rounded-lg hover:bg-teal-200 transition-colors">
              <p className="text-teal-900 font-semibold text-lg">📥 Entrada</p>
            </button>
            <button className="p-6 bg-blue-100 border-2 border-blue-500 rounded-lg hover:bg-blue-200 transition-colors">
              <p className="text-blue-900 font-semibold text-lg">🔍 Buscar Proyecto</p>
            </button>
            <button className="p-6 bg-red-100 border-2 border-red-500 rounded-lg hover:bg-red-200 transition-colors">
              <p className="text-red-900 font-semibold text-lg">📤 Salida</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EstudianteHome;

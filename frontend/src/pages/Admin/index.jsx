import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminHome = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const adminMenus = [
    {
      title: 'Gestionar Proyectos',
      description: 'Crear, editar y eliminar proyectos',
      icon: '📋',
      route: '/admin/proyectos',
    },
    {
      title: 'Gestionar Usuarios',
      description: 'Crear, editar y eliminar usuarios',
      icon: '👥',
      route: '/admin/usuarios',
    },
    {
      title: 'Reporte de Productividad',
      description: 'Ver reportes por usuario o general',
      icon: '📊',
      route: '/admin/reportes',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-teal-600 text-white p-4 shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">LabTrack - Administrador</h1>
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
            Panel de Administración
          </h2>
          <p className="text-gray-600 mb-8">
            Selecciona una opción para continuar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {adminMenus.map((menu) => (
              <button
                key={menu.route}
                onClick={() => navigate(menu.route)}
                className="p-6 bg-teal-50 border-2 border-teal-300 rounded-lg hover:bg-teal-100 transition-colors text-left"
              >
                <p className="text-3xl mb-2">{menu.icon}</p>
                <p className="text-teal-900 font-semibold text-lg">{menu.title}</p>
                <p className="text-teal-700 text-sm mt-2">{menu.description}</p>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminHome;

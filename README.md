# LabTrack - Sistema de Tracking de Asistencia y Productividad

LabTrack es una aplicación web responsive para monitorear la asistencia, tareas y productividad en laboratorios. Construida con React (frontend) y Cloud Functions de Firebase (backend).

## 📁 Estructura del Proyecto

```
LabTrack/
├── frontend/              # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/   # Componentes reutilizables
│   │   ├── pages/        # Páginas por perfil de usuario
│   │   ├── services/     # Servicios Firebase
│   │   ├── context/      # Context API para estado global
│   │   ├── routes/       # Configuración de rutas
│   │   └── utils/        # Utilidades
│   ├── .env.example      # Variables de entorno de ejemplo
│   └── package.json
│
├── backend/              # Cloud Functions Firebase
│   ├── functions/
│   │   ├── registros/    # Funciones para registros de entrada/salida
│   │   ├── usuarios/     # CRUD de usuarios
│   │   ├── proyectos/    # CRUD de proyectos
│   │   ├── reportes/     # Generación de reportes
│   │   └── common/       # Utilidades compartidas
│   ├── index.js          # Entry point
│   ├── .env.example      # Variables de entorno de ejemplo
│   └── package.json
│
├── Prototipo/           # Documentación y mockups PDF
└── README.md
```

## 🚀 Quick Start

### Requisitos
- Node.js >= 16
- npm >= 8
- Cuenta de Firebase

### Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Completa las variables de Firebase en .env.local
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

### Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Configura Firebase emulator o Cloud Functions
npm start
```

## 👥 Perfiles de Usuario

1. **Colaborador** - Registra entrada/salida con tareas
2. **Estudiante** - Registra entrada/salida con proyecto y muestras
3. **Visitante** - Registro simple de entrada/salida
4. **Administrador** - Gestión de usuarios, proyectos, reportes

## 🔐 Seguridad

- Contraseña de Admin configurada en variables de entorno
- Validaciones en backend antes de Firestore
- CORS configurado

## 📱 Responsive Design

- Mobile (375px+)
- Tablet (768px+)
- Desktop (1024px+)

## 🛠️ Stack Tecnológico

### Frontend
- React 18
- Vite
- Tailwind CSS
- Firebase SDK
- React Router
- Recharts (gráficos)
- React Hot Toast (notificaciones)

### Backend
- Firebase Cloud Functions
- Firebase Admin SDK
- Express.js
- Firebase Firestore

## 📝 Notas de Desarrollo

- Las funciones de Cloud están en `backend/functions`
- La estructura separada permite escalar cada parte independientemente
- Implementar validaciones en backend es crítico

## 📚 Documentación

Ver `Prototipo/` para mockups y especificaciones completas.

## 📄 Licencia

ISC

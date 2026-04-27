# 🚀 LabTrack - Guía de Desarrollo

## Requisitos Previos

- Node.js >= 16
- npm >= 8
- Git

## 🏃 Quick Start

### 1. Instalar Dependencias (si no lo has hecho)

```bash
# Frontend
cd frontend
npm install

# Backend (opcional por ahora)
cd ../backend
npm install
```

### 2. Ejecutar Frontend

```bash
cd frontend
npm run dev
```

El frontend estará disponible en: **http://localhost:5173**

### 3. Prueba Interactiva

#### 🎯 Probar cada perfil:

1. **Colaborador**
   - Click en el botón "Colaborador"
   - Deberías ver la página de Colaborador
   - Click "Salir" para volver a Home

2. **Estudiante**
   - Click en el botón "Estudiante"
   - Deberías ver la página de Estudiante
   - Click "Salir" para volver a Home

3. **Visitante**
   - Click en el botón "Visitante"
   - Deberías ver la página de Visitante
   - Click "Salir" para volver a Home

4. **Administrador** (Requiere contraseña)
   - Click en el botón "Administrador"
   - Modal pedirá contraseña
   - **Contraseña:** `admin123` (definida en `.env.local`)
   - Deberías ver el Panel de Administración
   - Click "Salir" para volver a Home

#### 🔐 Probar Seguridad

1. Intenta acceder a `/colaborador` directamente en la URL sin seleccionar un perfil
   - Deberías ser redirigido a Home
2. Intenta ingresar una contraseña incorrecta para Admin
   - Deberías ver un mensaje de error

## 📝 Variables de Entorno

El archivo `.env.local` ya está configurado con valores de prueba:

```
VITE_ADMIN_PASSWORD=admin123
```

**Nota:** Estos son valores dummy. Para Firebase real, necesitarás:
1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Obtener las credenciales
3. Actualizar `.env.local`

## 📁 Estructura Actual

```
frontend/
├── src/
│   ├── components/
│   │   └── AdminPasswordModal.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Colaborador/
│   │   ├── Estudiante/
│   │   ├── Visitante/
│   │   └── Admin/
│   ├── routes/
│   │   └── ProtectedRoute.jsx
│   ├── App.jsx (con React Router)
│   └── main.jsx
└── tailwind.config.js (Tailwind CSS)
```

## ✅ Checklist de Pruebas

- [ ] Frontend carga en localhost:5173
- [ ] Página Home muestra 4 botones de perfil
- [ ] Cada perfil redirecciona a su página correspondiente
- [ ] Logout devuelve a Home
- [ ] Modal de Admin aparece al seleccionar Administrador
- [ ] Contraseña admin123 permite acceso
- [ ] Contraseña incorrecta muestra error
- [ ] Rutas protegidas redirigen a Home si no estás autenticado
- [ ] Responsive en mobile (F12 → Toggle device toolbar)

## 🐛 Troubleshooting

### Puerto 5173 ya está en uso

```bash
npm run dev -- --port 3000
```

### Node modules corrupto

```bash
rm -rf node_modules package-lock.json
npm install
```

### Cambios no se reflejan

- Recarga la página (Ctrl+R o Cmd+R)
- Vacía el cache del navegador (Ctrl+Shift+Delete)

## 📱 Responsive Testing

1. Abre DevTools (F12)
2. Click en "Toggle device toolbar" (Ctrl+Shift+M)
3. Prueba en diferentes tamaños:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1024px+

## 🔄 Siguientes Pasos (Fase 3)

Una vez confirmes que todo funciona, continuaremos con:
- Implementar flujo de Colaborador
- Registros de entrada/salida
- Integración con Backend/Firebase

---

**¿Algún problema?** Verifica:
1. Node.js está instalado: `node -v`
2. npm está actualizado: `npm -v`
3. .env.local existe en `frontend/`
4. No hay errores en la consola (F12)

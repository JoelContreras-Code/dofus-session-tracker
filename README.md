# 🎮 Dofus Session Tracker

Aplicación web para medir sesiones de juego, registrar actividades y analizar métricas de rendimiento en Dofus.

---

## 🧱 Stack

- **Frontend**: React + Vite + TailwindCSS + Zustand
- **Backend**: Next.js API Routes
- **DB**: MySQL + Sequelize ORM

---

## ⚙️ Instalación paso a paso

### 1. Clonar e instalar dependencias raíz

```bash
npm install
```

### 2. Instalar dependencias del frontend

```bash
cd client
npm install
```

### 3. Instalar dependencias del backend

```bash
cd server
npm install
```

### 4. Configurar variables de entorno

Edita el archivo `.env` en la raíz con tus credenciales:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=dofus_tracker
DB_PORT=3306
```

### 5. Crear la base de datos en MySQL

```sql
CREATE DATABASE dofus_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 6. Ejecutar migraciones

```bash
cd server
npx sequelize-cli db:migrate
```

---

## 🚀 Desarrollo

Desde la raíz, corre frontend y backend al mismo tiempo:

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend:  `http://localhost:3000/api`

---

## 🌐 Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/sessions` | Lista todas las sesiones |
| POST | `/api/sessions` | Crea una sesión nueva |
| GET | `/api/metrics` | Métricas globales agregadas |
| POST | `/api/activities` | Registra una actividad |

---

## 📁 Estructura

```
dofus-session-tracker/
├── client/          # React + Vite
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── store/
│       ├── services/
│       ├── hooks/
│       └── utils/
├── server/          # Next.js API
│   ├── pages/api/
│   └── src/
│       ├── models/
│       ├── migrations/
│       ├── services/
│       └── config/
├── .env
└── package.json
```

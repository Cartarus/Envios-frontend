# Envíos Frontend

Aplicación frontend para la gestión de envíos y cotizaciones.

##  Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn
- Backend de Envíos corriendo

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Cartarus/Envios-frontend.git
cd Envios-frontend
```

### 2. Instalar dependencias

```bash
npm install
```

o con yarn:

```bash
yarn install
```

### 3. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .envExample .env
```

Edita el archivo `.env` y configura la URL del backend:

```
VITE_API_URL=http://localhost:3000/api
```

## Ejecutar la aplicación

### Modo desarrollo

```bash
npm run dev
```



La aplicación estará disponible en `http://localhost:5173`


##  Tecnologías

- React
- TypeScript
- Vite
- Redux Toolkit
- Material-UI
- React Router


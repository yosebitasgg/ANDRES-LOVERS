# Interlub Grease Recommender

Sistema de recomendacion de grasas industriales basado en similitud coseno y analisis competitivo. Incluye un frontend moderno en React y un backend FastAPI con modelos de machine learning.

## Caracteristicas

- **Recomendador de Grasas**: Busqueda por similitud con comparaciones visuales
- **Explorador de Datos**: Vista general del dataset con visualizacion de datos faltantes
- **Analisis Competitivo**: Comparacion de productos propios vs competencia
- **Multiples Metodos de Recomendacion**: Por contenido (TF-IDF), por caracteristicas, por rango, hibrido
- **Panel de Control**: Archivo .bat para iniciar/detener servicios facilmente

---

## Inicio Rapido

### Requisitos Previos

- Node.js 18+ y npm
- Python 3.10+
- pip

### Instalacion

1. **Instalar dependencias del frontend:**

```bash
npm install
```

2. **Instalar dependencias del backend:**

```bash
cd backend
pip install -r requirements.txt
```

### Ejecutar la Aplicacion

#### Opcion 1: Usar el Panel de Control (Recomendado)

Ejecuta el archivo `app.bat` ubicado en la raiz del proyecto:

```
app.bat
```

El panel de control ofrece las siguientes opciones:

| Opcion | Descripcion |
|--------|-------------|
| 1 | Iniciar servicios (Backend + Frontend) |
| 2 | Detener servicios |
| 3 | Reiniciar servicios |
| 4 | Verificar estado de los servicios |
| 5 | Abrir navegador (http://localhost:5173) |
| 6 | Ver documentacion API (http://localhost:8000/docs) |
| 0 | Salir |

#### Opcion 2: Iniciar Manualmente

**Terminal 1 - Backend:**
```bash
cd backend
python main.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### URLs de Acceso

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Documentacion API (Swagger) | http://localhost:8000/docs |

---

## Estructura del Proyecto

```
app/
├── app.bat                      # Panel de control para Windows
├── index.html                   # HTML principal
├── package.json                 # Dependencias del frontend
├── vite.config.ts              # Configuracion de Vite
├── tailwind.config.js          # Configuracion de Tailwind CSS
├── tsconfig.json               # Configuracion de TypeScript
│
├── backend/                     # Backend FastAPI
│   ├── main.py                 # Servidor API principal
│   └── requirements.txt        # Dependencias Python
│
├── modelos/                     # Modelos de ML y datos
│   └── recomendador/
│       ├── recomendador_grasas.py           # Clase del recomendador
│       ├── recomendador_grasas_competitivo.py # Recomendador competitivo
│       ├── datos_grasas_Tec.csv             # Dataset Interlub
│       ├── Grasas_Consolidado_Total.csv     # Dataset competencia
│       ├── ejemplos_uso.py                  # Ejemplos de uso
│       └── ejemplos_competitivo.py          # Ejemplos competitivos
│
├── src/                         # Codigo fuente del frontend
│   ├── main.tsx                # Punto de entrada
│   ├── App.tsx                 # Componente principal con rutas
│   ├── api/                    # Cliente API
│   │   └── apiClient.ts
│   ├── components/             # Componentes React
│   │   ├── common/             # Componentes reutilizables
│   │   ├── layout/             # Layout y navegacion
│   │   ├── recommender/        # Componentes del recomendador
│   │   ├── dataexplorer/       # Explorador de datos
│   │   ├── regressor/          # Componentes de regresion
│   │   └── metrics/            # Metricas del sistema
│   ├── contexts/               # Contextos de React
│   ├── layouts/                # Layouts de pagina
│   ├── pages/                  # Paginas principales
│   │   ├── HomeRecommender.tsx
│   │   ├── DataExplorer.tsx
│   │   ├── Regressor.tsx
│   │   ├── MetricsReports.tsx
│   │   └── HelpAbout.tsx
│   ├── services/               # Servicios y datos mock
│   ├── types/                  # Definiciones TypeScript
│   ├── styles/                 # Estilos globales
│   ├── i18n/                   # Internacionalizacion
│   ├── constants/              # Constantes
│   └── utils/                  # Utilidades
│
├── img/                         # Imagenes estaticas
│   ├── interlub.png
│   └── tec.svg
│
└── public/                      # Archivos publicos
```

---

## Descripcion de Paginas

### 1. Home / Recomendador

Interfaz principal para buscar grasas similares:
- Configurar parametros de busqueda (aceite base, espesante, grado NLGI, viscosidad, etc.)
- Obtener las K mejores recomendaciones ordenadas por similitud
- Visualizar resultados en grafico de barras y tabla detallada
- Comparar propiedades con grafico radar

### 2. Explorador de Datos

Entender el dataset y preprocesamiento:
- Ver estadisticas del dataset (registros, caracteristicas, tipos)
- Analizar distribucion de datos faltantes
- Explorar el pipeline de preprocesamiento
- Ver ejemplos de transformacion de datos

### 3. Regresor

Entrenar y usar modelos de regresion lineal:
- Seleccionar variable objetivo a predecir
- Elegir caracteristicas predictoras
- Entrenar modelo y ver metricas de rendimiento (R2, MAE, RMSE)
- Hacer predicciones con muestras personalizadas
- Visualizar valores reales vs predichos

### 4. Metricas y Reportes

Estadisticas de uso del sistema:
- Ver metricas del sistema (sesiones, tiempos de respuesta)
- Tendencias de actividad semanal
- Rationale de usabilidad y diseno

### 5. Ayuda / Acerca de

Documentacion y guias:
- Vision general del sistema
- Explicacion de similitud coseno con formula
- Guia de uso paso a paso
- Limitaciones actuales y roadmap

---

## API Endpoints

### Health Check
- `GET /api/health` - Verificar estado del servidor

### Dataset
- `GET /api/dataset/overview` - Resumen del dataset Interlub
- `GET /api/dataset/overview/rivals` - Resumen del dataset competencia
- `GET /api/dataset/categorical-options` - Opciones categoricas disponibles
- `GET /api/dataset/categorical-options/rivals` - Opciones categoricas de rivales

### Productos
- `GET /api/products` - Listar productos Interlub (paginado)
- `GET /api/products/count` - Conteo de productos
- `GET /api/products/{product_id}` - Obtener producto por codigo

### Recomendaciones
- `GET /api/recommend/by-popularity` - Por popularidad (completitud de datos)
- `POST /api/recommend/by-characteristics` - Por caracteristicas especificas
- `POST /api/recommend/by-content` - Por contenido (TF-IDF, similitud coseno)
- `POST /api/recommend/by-range` - Por rango de una propiedad
- `POST /api/recommend/hybrid` - Hibrido (contenido + filtros)

### Analisis Competitivo
- `GET /api/rivals` - Listar productos de competencia
- `POST /api/recommend/rivals-similar` - Encontrar rivales similares a un producto propio
- `POST /api/recommend/find-competitor` - Encontrar producto propio para competir con rival
- `POST /api/recommend/compare` - Comparar producto propio vs rival
- `GET /api/analysis/gap` - Analisis de gaps competitivos
- `GET /api/analysis/benchmarking/{propiedad}` - Benchmarking por propiedad
- `GET /api/analysis/competitive-matrix` - Matriz competitiva completa

---

## Stack Tecnologico

### Frontend
- React 18 con TypeScript
- Vite (build tool)
- Tailwind CSS (estilos)
- React Router v6 (navegacion)
- Recharts (graficos)
- Lucide React (iconos)

### Backend
- FastAPI (framework web)
- Uvicorn (servidor ASGI)
- Pandas (manipulacion de datos)
- NumPy (operaciones numericas)
- Scikit-learn (TF-IDF, similitud coseno)
- Pydantic (validacion de datos)

---

## Desarrollo

### Comandos Disponibles

```bash
# Frontend
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Compilar para produccion
npm run preview      # Previsualizar build de produccion
npm run lint         # Ejecutar linter

# Backend
python main.py       # Iniciar servidor FastAPI
```

### Puertos por Defecto

- Frontend (Vite): 5173
- Backend (FastAPI): 8000

### Variables de Entorno

El backend utiliza rutas relativas a su ubicacion. Los archivos CSV deben estar en:
- `modelos/recomendador/datos_grasas_Tec.csv` (productos Interlub)
- `modelos/recomendador/Grasas_Consolidado_Total.csv` (productos competencia)

---

## Solucion de Problemas

### El backend no inicia
1. Verificar que Python 3.10+ esta instalado
2. Verificar que las dependencias estan instaladas: `pip install -r backend/requirements.txt`
3. Verificar que los archivos CSV existen en `modelos/recomendador/`

### El frontend no conecta al backend
1. Verificar que el backend esta corriendo en puerto 8000
2. Verificar la configuracion CORS en `backend/main.py`
3. Verificar que no hay firewall bloqueando los puertos

### Errores de CORS
El backend permite origenes:
- http://localhost:5173
- http://localhost:3000
- http://127.0.0.1:5173

---

## Licencia

Proyecto academico - ITESM

## Autores

Equipo de Ingenieria - Tecnologico de Monterrey

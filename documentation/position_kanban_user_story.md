# User Story: Vista Kanban de Candidatos por Posición

## 📋 Historia de Usuario

**Como** reclutador o hiring manager  
**Quiero** visualizar y gestionar los candidatos de una posición específica en un tablero Kanban  
**Para** poder hacer seguimiento visual del proceso de contratación y actualizar fácilmente la fase en la que se encuentra cada candidato

---

## 🎯 Objetivo del Negocio

Proporcionar una interfaz intuitiva y visual que permita a los reclutadores gestionar eficientemente el pipeline de candidatos, reduciendo el tiempo de gestión y mejorando la experiencia del usuario mediante interacciones drag-and-drop.

---

## 📐 Requerimientos Funcionales

### 1. Navegación y Contexto
- **RF-01**: La página debe ser accesible desde el listado de posiciones mediante el botón "Ver proceso"
- **RF-02**: Debe mostrar el título de la posición en la parte superior de la página
- **RF-03**: Debe incluir un botón/ícono de navegación (flecha izquierda) que permita volver al listado de posiciones
- **RF-04**: La URL debe incluir el ID de la posición (e.g., `/position/:id`)

### 2. Visualización del Tablero Kanban
- **RF-05**: Debe mostrar columnas dinámicas basadas en las fases del proceso de entrevista
- **RF-06**: Las columnas deben ordenarse según el `orderIndex` de cada fase
- **RF-07**: Cada columna debe mostrar el nombre de la fase como encabezado
- **RF-08**: Las tarjetas de candidatos deben distribuirse en las columnas según su fase actual

### 3. Tarjetas de Candidatos
- **RF-09**: Cada tarjeta debe mostrar:
  - Nombre completo del candidato
  - Puntuación media (score)
- **RF-10**: Las tarjetas deben ser visualmente distinguibles y tener un diseño consistente
- **RF-11**: Debe mostrarse un indicador visual cuando la puntuación es 0 (candidato sin evaluar)

### 4. Funcionalidad Drag & Drop
- **RF-12**: Los usuarios deben poder arrastrar tarjetas de candidatos entre columnas
- **RF-13**: Al soltar una tarjeta en una nueva columna, debe actualizarse automáticamente la fase del candidato
- **RF-14**: Debe mostrarse feedback visual durante el arrastre (cursor, sombra, etc.)
- **RF-15**: Debe mostrarse un indicador de carga mientras se actualiza la fase en el backend

### 5. Manejo de Estados
- **RF-16**: Debe mostrar un estado de carga inicial mientras se obtienen los datos
- **RF-17**: Debe mostrar mensajes de error apropiados si falla la carga de datos
- **RF-18**: Debe mostrar notificaciones de éxito/error al actualizar la fase de un candidato
- **RF-19**: Debe manejar el caso cuando no hay candidatos para una posición

### 6. Responsive Design
- **RF-20**: En desktop: las columnas deben mostrarse horizontalmente con scroll si es necesario
- **RF-21**: En móvil/tablet: las columnas deben apilarse verticalmente ocupando todo el ancho
- **RF-22**: Las tarjetas deben adaptarse al ancho disponible en cada breakpoint

---

## 🔧 Componentes Frontend a Desarrollar

### Estructura de Componentes

```
src/
├── pages/
│   └── Position/
│       ├── Position.jsx (Componente principal de la página)
│       └── Position.css
├── components/
│   ├── KanbanBoard/
│   │   ├── KanbanBoard.jsx (Contenedor del tablero)
│   │   └── KanbanBoard.css
│   ├── KanbanColumn/
│   │   ├── KanbanColumn.jsx (Columna individual)
│   │   └── KanbanColumn.css
│   ├── CandidateCard/
│   │   ├── CandidateCard.jsx (Tarjeta de candidato)
│   │   └── CandidateCard.css
│   └── PageHeader/
│       ├── PageHeader.jsx (Header con título y navegación)
│       └── PageHeader.css
├── services/
│   └── positionService.js (Llamadas a API)
├── hooks/
│   ├── usePositionData.js (Hook para datos de posición)
│   └── useDragAndDrop.js (Hook para lógica drag & drop)
└── utils/
    └── candidateHelpers.js (Funciones auxiliares)
```

### Descripción de Componentes

#### 1. **Position.jsx** (Página Principal)
- **Responsabilidad**: Orquestar la carga de datos y renderizar el layout principal
- **Props**: Recibe `positionId` desde React Router
- **Estado**: 
  - `positionData` (nombre, interview flow)
  - `candidates` (lista de candidatos)
  - `loading`, `error`
- **Hooks**: `usePositionData`, `useParams`, `useNavigate`

#### 2. **KanbanBoard.jsx**
- **Responsabilidad**: Contenedor del tablero, maneja la lógica de drag & drop
- **Props**: 
  - `columns` (array de fases)
  - `candidates` (array de candidatos)
  - `onCandidateMove` (callback para actualizar fase)
- **Hooks**: `useDragAndDrop`
- **Librería sugerida**: `react-beautiful-dnd` o `@dnd-kit/core`

#### 3. **KanbanColumn.jsx**
- **Responsabilidad**: Renderizar una columna individual con sus candidatos
- **Props**:
  - `column` (datos de la fase)
  - `candidates` (candidatos filtrados para esta columna)
  - `onDrop` (callback cuando se suelta una tarjeta)
- **Features**: Drop zone, contador de candidatos

#### 4. **CandidateCard.jsx**
- **Responsabilidad**: Renderizar la información del candidato
- **Props**:
  - `candidate` (datos del candidato)
  - `draggable` (boolean)
- **Features**: Draggable, muestra score con estrellas o badge

#### 5. **PageHeader.jsx**
- **Responsabilidad**: Header con navegación y título
- **Props**:
  - `title` (nombre de la posición)
  - `onBack` (callback para volver)
- **Features**: Botón back, breadcrumbs opcionales

---

## 🔌 Integración con Backend

### Endpoints a Utilizar

#### 1. **GET /positions/:id/interviewFlow**
```javascript
// positionService.js
export const getPositionInterviewFlow = async (positionId) => {
  const response = await fetch(`${API_BASE_URL}/positions/${positionId}/interviewFlow`);
  if (!response.ok) throw new Error('Failed to fetch interview flow');
  return response.json();
};
```

**Uso**: Cargar al montar el componente para obtener:
- Nombre de la posición
- Fases del proceso (columnas del Kanban)

#### 2. **GET /positions/:id/candidates**
```javascript
// positionService.js
export const getPositionCandidates = async (positionId) => {
  const response = await fetch(`${API_BASE_URL}/positions/${positionId}/candidates`);
  if (!response.ok) throw new Error('Failed to fetch candidates');
  return response.json();
};
```

**Uso**: Cargar candidatos y distribuirlos en las columnas según `currentInterviewStep`

#### 3. **PUT /candidates/:id/stage**
```javascript
// positionService.js
export const updateCandidateStage = async (applicationId, newInterviewStepId) => {
  const response = await fetch(`${API_BASE_URL}/candidates/${applicationId}/stage`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      applicationId: applicationId.toString(),
      currentInterviewStep: newInterviewStepId.toString()
    })
  });
  if (!response.ok) throw new Error('Failed to update candidate stage');
  return response.json();
};
```

**Uso**: Actualizar cuando el usuario suelta una tarjeta en una nueva columna

### Estrategia de Carga de Datos

```javascript
// usePositionData.js
const usePositionData = (positionId) => {
  const [state, setState] = useState({
    positionName: '',
    columns: [],
    candidates: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Cargar en paralelo para mejor performance
        const [flowData, candidatesData] = await Promise.all([
          getPositionInterviewFlow(positionId),
          getPositionCandidates(positionId)
        ]);

        setState({
          positionName: flowData.positionName,
          columns: flowData.interviewFlow.interviewSteps.sort((a, b) => 
            a.orderIndex - b.orderIndex
          ),
          candidates: candidatesData,
          loading: false,
          error: null
        });
      } catch (error) {
        setState(prev => ({ ...prev, loading: false, error: error.message }));
      }
    };

    loadData();
  }, [positionId]);

  return state;
};
```

---

## ✅ Criterios de Aceptación

### AC-01: Navegación y Carga Inicial
- [ ] **DADO** que estoy en la página de listado de posiciones
- [ ] **CUANDO** hago clic en el botón "Ver proceso" de una posición
- [ ] **ENTONCES** debo ser redirigido a `/position/:id`
- [ ] **Y** debe mostrarse un indicador de carga mientras se obtienen los datos
- [ ] **Y** al completar la carga, debo ver el título de la posición y el tablero Kanban

### AC-02: Visualización del Tablero
- [ ] **DADO** que los datos se han cargado correctamente
- [ ] **CUANDO** visualizo el tablero
- [ ] **ENTONCES** debo ver una columna por cada fase del proceso de entrevista
- [ ] **Y** las columnas deben estar ordenadas según `orderIndex`
- [ ] **Y** cada columna debe mostrar el nombre de la fase como encabezado
- [ ] **Y** los candidatos deben estar distribuidos en las columnas correctas según su `currentInterviewStep`

### AC-03: Tarjetas de Candidatos
- [ ] **DADO** que hay candidatos en el proceso
- [ ] **CUANDO** visualizo una tarjeta de candidato
- [ ] **ENTONCES** debo ver el nombre completo del candidato
- [ ] **Y** debo ver la puntuación media (score)
- [ ] **Y** si el score es 0, debe mostrarse un indicador visual diferente (ej: "Sin evaluar")

### AC-04: Drag & Drop - Movimiento Exitoso
- [ ] **DADO** que estoy visualizando el tablero Kanban
- [ ] **CUANDO** arrastro una tarjeta de candidato a otra columna
- [ ] **Y** suelto la tarjeta en la nueva columna
- [ ] **ENTONCES** debe mostrarse un indicador de carga
- [ ] **Y** debe enviarse una petición PUT a `/candidates/:id/stage` con los datos correctos
- [ ] **Y** al recibir respuesta exitosa, la tarjeta debe permanecer en la nueva columna
- [ ] **Y** debe mostrarse una notificación de éxito

### AC-05: Drag & Drop - Manejo de Errores
- [ ] **DADO** que estoy arrastrando una tarjeta
- [ ] **CUANDO** la operación de actualización falla en el backend
- [ ] **ENTONCES** la tarjeta debe volver a su columna original
- [ ] **Y** debe mostrarse un mensaje de error descriptivo
- [ ] **Y** el usuario debe poder reintentar la operación

### AC-06: Responsive - Desktop
- [ ] **DADO** que estoy en un dispositivo desktop (>1024px)
- [ ] **CUANDO** visualizo el tablero
- [ ] **ENTONCES** las columnas deben mostrarse horizontalmente
- [ ] **Y** si hay muchas columnas, debe permitirse scroll horizontal
- [ ] **Y** las tarjetas deben tener un ancho fijo apropiado

### AC-07: Responsive - Móvil
- [ ] **DADO** que estoy en un dispositivo móvil (<768px)
- [ ] **CUANDO** visualizo el tablero
- [ ] **ENTONCES** las columnas deben apilarse verticalmente
- [ ] **Y** cada columna debe ocupar el 100% del ancho disponible
- [ ] **Y** el drag & drop debe funcionar con touch events

### AC-08: Navegación de Retorno
- [ ] **DADO** que estoy en la vista de posición
- [ ] **CUANDO** hago clic en la flecha de retorno
- [ ] **ENTONCES** debo volver a la página de listado de posiciones
- [ ] **Y** debe mantenerse el estado de filtros si los había

### AC-09: Estados Vacíos
- [ ] **DADO** que una posición no tiene candidatos
- [ ] **CUANDO** visualizo el tablero
- [ ] **ENTONCES** debo ver las columnas vacías
- [ ] **Y** debe mostrarse un mensaje indicando que no hay candidatos

### AC-10: Manejo de Errores de Carga
- [ ] **DADO** que hay un error al cargar los datos
- [ ] **CUANDO** la petición falla
- [ ] **ENTONCES** debe mostrarse un mensaje de error descriptivo
- [ ] **Y** debe ofrecerse un botón para reintentar la carga

---

## 🎨 Consideraciones de UX/UI

### Diseño Visual
- Usar colores consistentes con el design system de LTI
- Las tarjetas deben tener sombras sutiles y bordes redondeados
- Usar badges para mostrar el score (ej: estrellas, números con color)
- Indicadores visuales claros para drag & drop (cursor grab/grabbing)

### Interacciones
- Animaciones suaves al mover tarjetas (300ms transition)
- Feedback inmediato al iniciar drag (elevación de tarjeta)
- Highlight de la columna de destino al hacer hover
- Loading spinners durante operaciones asíncronas

### Accesibilidad
- Soporte de navegación por teclado
- ARIA labels apropiados para screen readers
- Contraste de colores WCAG AA compliant
- Focus visible en elementos interactivos

---

## 📊 Métricas de Éxito

- **Performance**: Tiempo de carga inicial < 2 segundos
- **Usabilidad**: Tasa de éxito en drag & drop > 95%
- **Responsive**: Funcionalidad completa en mobile y desktop
- **Error Rate**: Tasa de errores en actualización < 5%

---

## 🔄 Dependencias y Librerías Sugeridas

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-router-dom": "^6.x",
    "@dnd-kit/core": "^6.x",
    "@dnd-kit/sortable": "^7.x",
    "@dnd-kit/utilities": "^3.x"
  }
}
```

**Alternativa**: `react-beautiful-dnd` (más simple pero menos mantenida)

---

## 🚀 Fases de Implementación Sugeridas

### Fase 1: Setup y Estructura Base (2-3 días)
- Crear estructura de componentes
- Configurar routing
- Implementar servicios de API
- Crear hooks personalizados

### Fase 2: UI Estática (2-3 días)
- Implementar componentes visuales sin drag & drop
- Aplicar estilos y responsive design
- Integrar carga de datos desde API

### Fase 3: Drag & Drop (3-4 días)
- Implementar funcionalidad de arrastre
- Integrar actualización con backend
- Manejo de estados y errores

### Fase 4: Pulido y Testing (2-3 días)
- Optimizaciones de performance
- Testing de casos edge
- Ajustes de UX/UI
- Documentación

---

## 📝 Notas Técnicas

### Mapeo de Candidatos a Columnas
```javascript
// Agrupar candidatos por fase
const groupCandidatesByStage = (candidates, columns) => {
  return columns.reduce((acc, column) => {
    acc[column.id] = candidates.filter(
      candidate => candidate.currentInterviewStep === column.name
    );
    return acc;
  }, {});
};
```

### Optimización de Renders
- Usar `React.memo` en `CandidateCard` para evitar re-renders innecesarios
- Implementar `useMemo` para el agrupamiento de candidatos
- Considerar virtualización si hay >50 candidatos por columna

### Manejo de Estado Optimista
```javascript
const handleCandidateMove = async (candidateId, newStageId) => {
  // Actualizar UI inmediatamente (optimistic update)
  updateCandidateLocally(candidateId, newStageId);
  
  try {
    await updateCandidateStage(candidateId, newStageId);
    showSuccessNotification();
  } catch (error) {
    // Revertir cambio si falla
    revertCandidateMove(candidateId);
    showErrorNotification(error.message);
  }
};
```

---

## ✨ Mejoras Futuras (Fuera del Scope Inicial)

- Filtrado de candidatos dentro del Kanban
- Vista de detalles del candidato en modal al hacer clic
- Indicadores de tiempo en cada fase
- Notificaciones en tiempo real con WebSockets
- Exportación de datos del pipeline
- Analytics del proceso de contratación

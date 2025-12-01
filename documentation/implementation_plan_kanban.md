# Plan de Implementación Final: Vista Kanban de Candidatos por Posición

## 📋 Resumen Ejecutivo

Este documento detalla el plan de implementación aprobado para desarrollar la vista Kanban de gestión de candidatos por posición, basado en las decisiones técnicas confirmadas.

---

## ✅ Decisiones Técnicas Confirmadas

| Aspecto | Decisión Final | Justificación |
|---------|----------------|---------------|
| **Drag & Drop** | @dnd-kit/core | Moderna, mantenida activamente, mejor soporte TypeScript y accesibilidad |
| **Lenguaje** | TypeScript (.tsx) | Type safety, consistencia con el proyecto, mejor mantenibilidad |
| **Estado** | Context + Hooks | Suficiente para este scope, sin overhead de librerías adicionales |
| **API Client** | Axios instance centralizada | Configuración centralizada, interceptors, mejor mantenibilidad |
| **Notificaciones** | Bootstrap Toasts | Ya incluido en el proyecto (react-bootstrap), sin dependencias extra |
| **Routing** | Configurar React Router desde cero | No existe configuración actual, se implementará |

---

## 🎯 Objetivos del Proyecto

1. Crear interfaz Kanban para visualizar candidatos por posición
2. Implementar drag-and-drop para actualizar fases de candidatos
3. Integrar con endpoints backend existentes
4. Garantizar responsive design (desktop y móvil)
5. Proporcionar feedback visual y manejo robusto de errores

---

## 🏗️ Arquitectura de Componentes

### Estructura de Archivos a Crear

```
frontend/src/
├── pages/
│   └── Position/
│       ├── Position.tsx                    [NUEVO]
│       └── Position.module.css             [NUEVO]
│
├── components/
│   ├── KanbanBoard/
│   │   ├── KanbanBoard.tsx                 [NUEVO]
│   │   └── KanbanBoard.module.css          [NUEVO]
│   │
│   ├── KanbanColumn/
│   │   ├── KanbanColumn.tsx                [NUEVO]
│   │   └── KanbanColumn.module.css         [NUEVO]
│   │
│   ├── CandidateCard/
│   │   ├── CandidateCard.tsx               [NUEVO]
│   │   └── CandidateCard.module.css        [NUEVO]
│   │
│   ├── PageHeader/
│   │   ├── PageHeader.tsx                  [NUEVO]
│   │   └── PageHeader.module.css           [NUEVO]
│   │
│   └── Toast/
│       ├── ToastNotification.tsx           [NUEVO]
│       └── ToastNotification.module.css    [NUEVO]
│
├── services/
│   ├── api.ts                              [NUEVO]
│   └── positionService.ts                  [NUEVO]
│
├── hooks/
│   ├── usePositionData.ts                  [NUEVO]
│   └── useToast.ts                         [NUEVO]
│
├── types/
│   └── position.types.ts                   [NUEVO]
│
├── utils/
│   └── candidateHelpers.ts                 [NUEVO]
│
├── App.tsx                                 [MODIFICAR]
└── components/Positions.tsx                [MODIFICAR]
```

### Archivos de Configuración

```
frontend/
├── .env                                    [NUEVO]
└── package.json                            [MODIFICAR - agregar dependencias]
```

---

## 📦 Dependencias a Instalar

```json
{
  "dependencies": {
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@dnd-kit/utilities": "^3.2.2"
  }
}
```

**Comando de instalación:**
```bash
cd frontend
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

---

## 🔌 Integración con Backend

### Configuración de API

**Archivo: `frontend/.env`** (a crear)
```env
REACT_APP_API_URL=http://localhost:3010
```

### Endpoints a Consumir

| Método | Endpoint | Propósito | Respuesta |
|--------|----------|-----------|-----------|
| GET | `/positions/:id/interviewFlow` | Obtener fases del proceso | `{ positionName, interviewFlow }` |
| GET | `/positions/:id/candidates` | Obtener candidatos de la posición | `[{ fullName, currentInterviewStep, averageScore }]` |
| PUT | `/candidates/:id/stage` | Actualizar fase del candidato | `{ message, data }` |

---

## 📐 Especificación de Componentes

### 1. **Position.tsx** (Página Principal)

**Responsabilidades:**
- Orquestar carga de datos usando `usePositionData`
- Renderizar layout principal con PageHeader y KanbanBoard
- Manejar estados de carga, error y vacío
- Gestionar notificaciones con `useToast`

**Props:**
- Ninguna (obtiene `positionId` de URL params)

**Estado:**
```typescript
{
  positionName: string;
  columns: InterviewStep[];
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
}
```

**Hooks utilizados:**
- `useParams()` - obtener positionId de URL
- `useNavigate()` - navegación programática
- `usePositionData(positionId)` - cargar datos
- `useToast()` - mostrar notificaciones

---

### 2. **KanbanBoard.tsx**

**Responsabilidades:**
- Contenedor principal del tablero
- Implementar lógica de drag & drop con @dnd-kit
- Distribuir candidatos en columnas
- Manejar evento `onDragEnd` y actualizar backend

**Props:**
```typescript
{
  columns: InterviewStep[];
  candidates: Candidate[];
  onCandidateMove: (candidateId: string, newStageId: number) => Promise<void>;
}
```

**Características:**
- Usa `DndContext` de @dnd-kit
- Implementa actualización optimista
- Revierte cambios si falla la actualización

---

### 3. **KanbanColumn.tsx**

**Responsabilidades:**
- Renderizar una columna individual
- Mostrar header con nombre de fase
- Contador de candidatos
- Drop zone para recibir tarjetas

**Props:**
```typescript
{
  column: InterviewStep;
  candidates: Candidate[];
}
```

**Características:**
- Usa `useDroppable` de @dnd-kit
- Muestra empty state si no hay candidatos
- Highlight visual al hacer hover durante drag

---

### 4. **CandidateCard.tsx**

**Responsabilidades:**
- Renderizar información del candidato
- Mostrar nombre completo y score
- Indicador especial para score = 0

**Props:**
```typescript
{
  candidate: Candidate;
}
```

**Características:**
- Usa `useDraggable` de @dnd-kit
- Muestra score con badge de Bootstrap
- Cursor grab/grabbing
- Elevación visual al arrastrar

---

### 5. **PageHeader.tsx**

**Responsabilidades:**
- Mostrar título de la posición
- Botón de navegación hacia atrás
- Breadcrumbs (opcional)

**Props:**
```typescript
{
  title: string;
  onBack: () => void;
}
```

**Características:**
- Icono de flecha izquierda (react-bootstrap-icons)
- Responsive: se adapta a móvil

---

### 6. **ToastNotification.tsx**

**Responsabilidades:**
- Mostrar notificaciones de éxito/error
- Auto-dismiss después de 3 segundos

**Props:**
```typescript
{
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}
```

**Características:**
- Usa Bootstrap Toast
- Posición: top-right
- Animación de entrada/salida

---

## 🔧 Servicios y Utilidades

### API Client (`services/api.ts`)

```typescript
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3010',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para logging de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
```

### Position Service (`services/positionService.ts`)

```typescript
import { apiClient } from './api';
import { PositionData, Candidate, UpdateStagePayload } from '../types/position.types';

export const positionService = {
  getInterviewFlow: async (positionId: string): Promise<PositionData> => {
    const { data } = await apiClient.get(`/positions/${positionId}/interviewFlow`);
    return data;
  },

  getCandidates: async (positionId: string): Promise<Candidate[]> => {
    const { data } = await apiClient.get(`/positions/${positionId}/candidates`);
    return data;
  },

  updateCandidateStage: async (
    candidateId: string,
    payload: UpdateStagePayload
  ) => {
    const { data } = await apiClient.put(`/candidates/${candidateId}/stage`, payload);
    return data;
  },
};
```

### Custom Hook: usePositionData (`hooks/usePositionData.ts`)

```typescript
import { useState, useEffect } from 'react';
import { positionService } from '../services/positionService';
import { InterviewStep, Candidate } from '../types/position.types';

interface PositionState {
  positionName: string;
  columns: InterviewStep[];
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
}

export const usePositionData = (positionId: string) => {
  const [state, setState] = useState<PositionState>({
    positionName: '',
    columns: [],
    candidates: [],
    loading: true,
    error: null,
  });

  const refetch = async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    
    try {
      const [flowData, candidatesData] = await Promise.all([
        positionService.getInterviewFlow(positionId),
        positionService.getCandidates(positionId),
      ]);

      setState({
        positionName: flowData.positionName,
        columns: flowData.interviewFlow.interviewSteps.sort(
          (a, b) => a.orderIndex - b.orderIndex
        ),
        candidates: candidatesData,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Error loading data',
      }));
    }
  };

  useEffect(() => {
    refetch();
  }, [positionId]);

  return { ...state, refetch };
};
```

### Custom Hook: useToast (`hooks/useToast.ts`)

```typescript
import { useState } from 'react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastState {
  show: boolean;
  message: string;
  type: ToastType;
}

export const useToast = () => {
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: '',
    type: 'info',
  });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  return { toast, showToast, hideToast };
};
```

### Helper Functions (`utils/candidateHelpers.ts`)

```typescript
import { Candidate, InterviewStep } from '../types/position.types';

/**
 * Agrupa candidatos por fase del proceso
 */
export const groupCandidatesByStage = (
  candidates: Candidate[],
  columns: InterviewStep[]
): Record<number, Candidate[]> => {
  return columns.reduce((acc, column) => {
    acc[column.id] = candidates.filter(
      (candidate) => candidate.currentInterviewStep === column.name
    );
    return acc;
  }, {} as Record<number, Candidate[]>);
};

/**
 * Formatea el score para visualización
 */
export const formatScore = (score: number): string => {
  if (score === 0) return 'Sin evaluar';
  return `${score.toFixed(1)} ⭐`;
};

/**
 * Obtiene la clase de badge según el score
 */
export const getScoreBadgeClass = (score: number): string => {
  if (score === 0) return 'bg-secondary';
  if (score < 3) return 'bg-danger';
  if (score < 4) return 'bg-warning';
  return 'bg-success';
};
```

---

## 📝 Tipos TypeScript

### Archivo: `types/position.types.ts`

```typescript
export interface InterviewStep {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
}

export interface InterviewFlow {
  id: number;
  description: string;
  interviewSteps: InterviewStep[];
}

export interface PositionData {
  positionName: string;
  interviewFlow: InterviewFlow;
}

export interface Candidate {
  id?: number;
  applicationId?: number;
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
}

export interface UpdateStagePayload {
  applicationId: string;
  currentInterviewStep: string;
}

export interface UpdateStageResponse {
  message: string;
  data: {
    id: number;
    positionId: number;
    candidateId: number;
    applicationDate: string;
    currentInterviewStep: number;
    notes: string | null;
    interviews: any[];
  };
}
```

---

## 🎨 Guía de Estilos

### Principios de Diseño

1. **Consistencia con Bootstrap**: Usar clases de Bootstrap cuando sea posible
2. **CSS Modules**: Para estilos específicos de componentes
3. **Variables CSS**: Para colores y espaciados reutilizables
4. **Responsive First**: Mobile-first approach

### Breakpoints

```css
/* Mobile */
@media (max-width: 767px) {
  /* Columnas apiladas verticalmente */
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Columnas con scroll horizontal */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Layout horizontal completo */
}
```

### Paleta de Colores (Bootstrap)

- **Primary**: Azul (#0d6efd)
- **Success**: Verde (#198754)
- **Warning**: Amarillo (#ffc107)
- **Danger**: Rojo (#dc3545)
- **Secondary**: Gris (#6c757d)

### Animaciones

```css
/* Transición suave para drag & drop */
.candidate-card {
  transition: transform 300ms ease, box-shadow 300ms ease;
}

.candidate-card.dragging {
  transform: scale(1.05);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  cursor: grabbing;
}

.column.drag-over {
  background-color: rgba(13, 110, 253, 0.1);
  border: 2px dashed #0d6efd;
}
```

---

## 🔄 Flujo de Datos

### 1. Carga Inicial

```
Usuario navega a /position/:id
    ↓
Position.tsx monta
    ↓
usePositionData(positionId) ejecuta
    ↓
Promise.all([getInterviewFlow, getCandidates])
    ↓
Estado actualizado con datos
    ↓
KanbanBoard renderiza con columnas y candidatos
```

### 2. Drag & Drop

```
Usuario arrastra CandidateCard
    ↓
onDragStart - feedback visual
    ↓
Usuario suelta en nueva columna
    ↓
onDragEnd - captura evento
    ↓
Actualización optimista del estado local
    ↓
PUT /candidates/:id/stage
    ↓
¿Éxito?
  ├─ Sí → showToast('success')
  └─ No → Revertir estado + showToast('error')
```

### 3. Manejo de Errores

```
Error en carga inicial
    ↓
setState({ error: message })
    ↓
Renderizar ErrorState con botón "Reintentar"
    ↓
Usuario hace clic en "Reintentar"
    ↓
refetch() - volver a cargar datos
```

---

## 🚀 Plan de Implementación por Fases

### **FASE 1: Setup y Configuración** ⏱️ 1-2 horas

**Tareas:**
1. ✅ Crear archivo `.env` en `/frontend`
2. ✅ Instalar dependencias (@dnd-kit)
3. ✅ Crear estructura de carpetas
4. ✅ Configurar React Router en `App.tsx`
5. ✅ Crear archivo de tipos `position.types.ts`

**Entregables:**
- Estructura de carpetas completa
- Dependencias instaladas
- Routing configurado

---

### **FASE 2: Servicios y Hooks** ⏱️ 2-3 horas

**Tareas:**
1. ✅ Implementar `api.ts` (axios instance)
2. ✅ Implementar `positionService.ts`
3. ✅ Implementar `usePositionData.ts`
4. ✅ Implementar `useToast.ts`
5. ✅ Implementar `candidateHelpers.ts`

**Entregables:**
- Servicios de API funcionales
- Hooks personalizados testeados
- Funciones auxiliares

---

### **FASE 3: Componentes Base** ⏱️ 3-4 horas

**Tareas:**
1. ✅ Implementar `PageHeader.tsx` + estilos
2. ✅ Implementar `CandidateCard.tsx` + estilos (sin drag)
3. ✅ Implementar `KanbanColumn.tsx` + estilos (sin drop)
4. ✅ Implementar `ToastNotification.tsx` + estilos

**Entregables:**
- Componentes visuales funcionales
- Estilos aplicados
- Componentes aislados testeables

---

### **FASE 4: Integración Drag & Drop** ⏱️ 4-5 horas

**Tareas:**
1. ✅ Integrar `useDraggable` en `CandidateCard`
2. ✅ Integrar `useDroppable` en `KanbanColumn`
3. ✅ Implementar `KanbanBoard.tsx` con `DndContext`
4. ✅ Implementar lógica `onDragEnd`
5. ✅ Implementar actualización optimista
6. ✅ Implementar rollback en caso de error

**Entregables:**
- Drag & drop funcional
- Actualización de backend
- Manejo de errores robusto

---

### **FASE 5: Página Principal** ⏱️ 2-3 horas

**Tareas:**
1. ✅ Implementar `Position.tsx`
2. ✅ Integrar todos los componentes
3. ✅ Implementar estados de carga
4. ✅ Implementar estado de error con retry
5. ✅ Implementar empty state
6. ✅ Aplicar estilos de página

**Entregables:**
- Página completa funcional
- Todos los estados manejados
- UX pulida

---

### **FASE 6: Responsive y Estilos** ⏱️ 3-4 horas

**Tareas:**
1. ✅ Estilos desktop (layout horizontal)
2. ✅ Estilos tablet (scroll horizontal)
3. ✅ Estilos mobile (columnas verticales)
4. ✅ Animaciones y transiciones
5. ✅ Touch events para móvil
6. ✅ Ajustes de accesibilidad (ARIA labels)

**Entregables:**
- UI responsive en todos los breakpoints
- Animaciones suaves
- Accesibilidad mejorada

---

### **FASE 7: Integración y Testing** ⏱️ 2-3 horas

**Tareas:**
1. ✅ Actualizar `Positions.tsx` con navegación
2. ✅ Testing manual de todos los criterios de aceptación
3. ✅ Testing en diferentes navegadores
4. ✅ Testing en dispositivos móviles
5. ✅ Optimizaciones de performance (React.memo, useMemo)
6. ✅ Documentación de código

**Entregables:**
- Feature completamente integrado
- Todos los AC verificados
- Código optimizado y documentado

---

## ✅ Criterios de Aceptación (Checklist)

### AC-01: Navegación y Carga Inicial
- [ ] Botón "Ver proceso" en Positions navega a `/position/:id`
- [ ] Se muestra spinner de carga al cargar datos
- [ ] Al completar carga, se muestra título y tablero

### AC-02: Visualización del Tablero
- [ ] Se muestra una columna por cada fase
- [ ] Columnas ordenadas por `orderIndex`
- [ ] Candidatos distribuidos en columnas correctas

### AC-03: Tarjetas de Candidatos
- [ ] Tarjeta muestra nombre completo
- [ ] Tarjeta muestra score
- [ ] Score = 0 muestra "Sin evaluar"

### AC-04: Drag & Drop - Éxito
- [ ] Tarjeta se puede arrastrar
- [ ] Al soltar, se muestra loading
- [ ] Se envía PUT correcto al backend
- [ ] Se muestra notificación de éxito

### AC-05: Drag & Drop - Error
- [ ] Si falla, tarjeta vuelve a columna original
- [ ] Se muestra mensaje de error
- [ ] Usuario puede reintentar

### AC-06: Responsive - Desktop
- [ ] Columnas horizontales
- [ ] Scroll horizontal si es necesario
- [ ] Tarjetas con ancho apropiado

### AC-07: Responsive - Móvil
- [ ] Columnas apiladas verticalmente
- [ ] Columnas ocupan 100% ancho
- [ ] Touch drag funciona

### AC-08: Navegación de Retorno
- [ ] Flecha vuelve a /positions
- [ ] Estado de filtros se mantiene (si aplica)

### AC-09: Estados Vacíos
- [ ] Columnas vacías muestran mensaje
- [ ] UI sigue siendo usable

### AC-10: Manejo de Errores
- [ ] Error de carga muestra mensaje descriptivo
- [ ] Botón "Reintentar" funciona

---

## 📊 Estimación de Tiempo Total

| Fase | Estimación | Complejidad |
|------|------------|-------------|
| Fase 1: Setup | 1-2h | Baja |
| Fase 2: Servicios | 2-3h | Media |
| Fase 3: Componentes Base | 3-4h | Media |
| Fase 4: Drag & Drop | 4-5h | Alta |
| Fase 5: Página Principal | 2-3h | Media |
| Fase 6: Responsive | 3-4h | Media |
| Fase 7: Testing | 2-3h | Baja |
| **TOTAL** | **17-24 horas** | - |

---

## 🎯 Métricas de Éxito

- ✅ Tiempo de carga inicial < 2 segundos
- ✅ Drag & drop funciona en 100% de intentos (sin bugs)
- ✅ UI responsive en mobile, tablet y desktop
- ✅ Tasa de errores de actualización < 5%
- ✅ Código TypeScript sin errores de compilación
- ✅ Todos los criterios de aceptación cumplidos

---

## 🚨 Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Endpoints backend no disponibles | Media | Alto | Usar datos mock inicialmente, verificar endpoints antes de integrar |
| Problemas de CORS | Baja | Medio | Configurar proxy en package.json o CORS en backend |
| Performance con muchos candidatos | Baja | Medio | Implementar virtualización si >50 candidatos |
| Bugs en drag & drop móvil | Media | Alto | Testing exhaustivo en dispositivos reales |
| Incompatibilidad TypeScript | Baja | Bajo | Usar tipos estrictos desde el inicio |

---

## 📚 Referencias y Recursos

- **@dnd-kit Documentation**: https://docs.dndkit.com/
- **React Router v6**: https://reactrouter.com/
- **React Bootstrap**: https://react-bootstrap.github.io/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/

---

## 🔄 Próximos Pasos

1. **Revisión del Plan**: Validar este documento con el equipo
2. **Aprobación**: Obtener aprobación para proceder
3. **Inicio de Desarrollo**: Comenzar con Fase 1
4. **Reviews Incrementales**: Review al final de cada fase
5. **Testing Final**: QA completo antes de merge
6. **Deploy**: Integrar a rama principal

---

## 📝 Notas Adicionales

- **Backend**: Se asume que los endpoints están implementados según la especificación
- **API URL**: Configurada en `.env` como `http://localhost:3010`
- **Compatibilidad**: React 18.3.1, TypeScript 4.9.5
- **Browser Support**: Chrome, Firefox, Safari (últimas 2 versiones)

---

**Documento creado**: 2025-11-30  
**Última actualización**: 2025-11-30  
**Estado**: ✅ Aprobado para implementación  
**Desarrollador**: Por asignar

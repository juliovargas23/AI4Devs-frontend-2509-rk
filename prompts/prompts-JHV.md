# Prompts - JHV

Este archivo documenta los prompts utilizados durante el desarrollo del proyecto.

---

## Refinando Requerimientos

**Prompt:**
Lee el documento @[documentation/interface_positions.md] y como un experto en producto y líder de desarrollo, elabora un user story que detalle los requerimientos usando las mejores prácticas de desarrollo frontend y los componentes a utilizar del backend para cumplir con el requisito, también incluye los criterios de aceptación.

**Resultado:**
Se creó un documento completo de user story (`position_kanban_user_story.md`) con requerimientos funcionales detallados, arquitectura de componentes frontend, integración con endpoints backend, 10 criterios de aceptación específicos, y guías de implementación por fases.

---

## Planificación

**Prompt:**
Como experto desarrollador frontend, siguiendo los requerimientos de la historia de usuario @[documentation/position_kanban_user_story.md] realiza un plan de ejecución y realiza las preguntas necesarias antes de empezar, si tienes preguntas ofrece 3 opciones y dime tu recomendación.

Mis respuestas:
1. A (@dnd-kit/core)
2. A (TypeScript)
3. A (Context + Hooks)
4. C (Axios instance centralizada - ya existe .env en backend)
5. B (Bootstrap Toasts)
6. No está configurado el React Router

**Resultado:**
Se creó un plan de implementación detallado (`implementation_plan_kanban.md`) con 7 fases de desarrollo, especificaciones completas de 6 componentes principales, configuración de servicios y hooks personalizados, estimación de 17-24 horas, y checklist de 10 criterios de aceptación. El plan incluye arquitectura de archivos, tipos TypeScript, flujos de datos, y guía de estilos responsive.

---

## Ejecución

**Prompt:**
Procede con la ejecución del plan [implementation_plan_kanban.md] teniendo en cuenta las mejores prácticas documentadas en [ManifestoBuenasPracticas.md].

**Resultado:**
Se implementó la vista Kanban de candidatos con drag-and-drop, servicios y hooks TypeScript, notificaciones y routing completo según el plan y el manifiesto de buenas prácticas.

---

## Troubleshooting

**Prompt:**
Al hacer clic en ver progreso genera el siguiente error: No routes matched location "/position/1" y la página está en blanco.

**Resultado:**
Se reconfiguró el enrutamiento moviendo el BrowserRouter al nivel raíz, añadiendo una ruta wildcard y asegurando que la ruta `/position/:id` esté disponible para eliminar el error de ruta no encontrada.

---

**Prompt:**
Nuevo error: You cannot render a <Router> inside another <Router>. You should never have more than one in your app.

**Resultado:**
Se eliminó el `BrowserRouter` redundante al borrar `frontend/src/App.js`, dejando un único enrutador en `index.tsx` y evitando la doble inicialización del router.

---

**Prompt:**
Carga positions pero aparece error HTML desde `/positions/:id/candidates` y no se puede navegar a la página principal con posiciones y alta de candidatos.

**Resultado:**
Se reintrodujeron las rutas principales (`/`, `/add-candidate`) en `App.tsx` y se manejó el 404 de candidatos en `usePositionData` usando un fallback vacío cuando el backend no expone `/positions/:id/candidates`, evitando romper la pantalla de posición.

---

**Prompt:**
Aún aparece error al entrar a “Ver progreso” por ausencia de `/positions/:id/interviewFlow`.

**Resultado:**
`usePositionData` ahora detecta 404 en el flujo de entrevistas, evita romper la carga, muestra estado vacío con mensaje y permite seguir navegando sin crash aunque el backend no exponga ese endpoint.

---

## Troubleshooting Backend

**Prompt:**
Consulta al backend `http://localhost:3010/positions/1/candidates` devuelve HTML con “Cannot GET /positions/1/candidates”.

**Resultado:**
Se agregó compatibilidad en el backend para rutas en plural (`/positions`) y alias camelCase (`/interviewFlow`) en `backend/src/index.ts` y `backend/src/routes/positionRoutes.ts`, asegurando que `/positions/:id/candidates` y `/positions/:id/interviewFlow` respondan correctamente.

---

## Troubleshooting Frontend

**Prompt:**
Error en “Ver progreso”: `No pudimos cargar la posición. undefined is not an object (evaluating '_flowData.interviewFlow.interviewSteps.sort')`.

**Resultado:**
Se fortaleció `usePositionData` para tolerar respuestas sin `interviewFlow` ni `interviewSteps`, clonando y ordenando de forma segura y mostrando mensaje de flujo no configurado en lugar de romper la pantalla.

---

**Prompt:**
El endpoint `/positions/:id/interviewFlow` responde con `{ interviewFlow: { positionName, interviewFlow: {...} } }`, pero el frontend sigue mostrando “No hay flujo de entrevistas configurado.”

**Resultado:**
`usePositionData` ahora normaliza ambas formas de respuesta (anidada y plana), extrayendo `positionName` y `interviewSteps` correctamente para renderizar el tablero en “Ver progreso”.

---

**Prompt:**
Al arrastrar una tarjeta la animación no es fluida.

**Resultado:**
Se añadió `DragOverlay` con la tarjeta activa en el tablero y se ajustaron transiciones de `CandidateCard` para lograr un drag más suave y sin saltos.

---

**Prompt:**
Al arrastrar un candidato aparece `Cannot PUT /candidates/1/stage`.

**Resultado:**
Se alineó el frontend con el backend: la actualización de etapa ahora golpea `/candidates/:id` y envía `currentInterviewStep` como id numérico, eliminando el endpoint inexistente `/candidates/:id/stage`.

---

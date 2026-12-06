# Diario del Héroe · To-Do List de The Legend of Zelda

Aplicación de lista de tareas (proyecto de *Introducción al desarrollo de aplicaciones móviles*, Universidad Galileo) con temática de **The Legend of Zelda**. Las tareas se organizan **por juego de la saga**: cada juego tiene sus propias metas y se pueden añadir tareas relacionadas con él.

Hecha con **Ionic Framework (React + TypeScript + Vite)**. Es una aplicación web móvil / PWA instalable.

## Funcionalidades

- **Inicio:** resumen de tareas pendientes y completadas, "salud del héroe" (corazones según el avance) y progreso por juego.
- **Juegos:** lista de 20 juegos de la saga (1986–2024) con buscador y contadores por juego.
- **Pantalla de cada juego:** tareas pendientes / hechas / todas, metas sugeridas del juego y botón para añadir.
- **Nueva tarea:** juego, título, descripción y tipo (**Trabajo, Casa, Negocios**).
- **Lista de tareas:** marcar como completada y eliminar (con confirmación).
- **Detalle de tarea:** título, descripción, tipo, juego y estado.
- Los datos se guardan en el dispositivo (localStorage).

## Ejecutar localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
npm run preview  # sirve /dist
```

## Despliegue

Desplegada en Vercel (framework Vite, directorio de salida dist). vercel.json redirige todas las rutas a index.html.

> Proyecto académico sin fines de lucro. The Legend of Zelda es marca de Nintendo; esta app no usa arte ni logos oficiales.

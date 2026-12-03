---
name: revisar-novedades
description: Revisa las novedades de Arvox Turnos, Arvox Gym y la página de Arvox Labs (novedades.md y los commits desde la última revisión) y propone qué actualizar en la página, las guías, los manuales y el contenido de Instagram. Usar cuando Santiago pida revisar novedades, ponerse al día o ver qué publicar.
---

# Revisar novedades

Objetivo: que los cambios de las apps lleguen a la página de Arvox Labs, a las guías y manuales, y al contenido, sin que nada se publique sin el visto bueno de Santiago.

## 1. Juntar lo nuevo

1. Leé `novedades.md`: la sección «Última revisión» (fecha y último commit revisado de cada repositorio) y las entradas de «Pendientes de revisar».
2. Por cada repositorio, listá los commits desde el último revisado, como control de lo que no se anotó (solo lectura):
   ```bash
   git -C ../app-turnos log --format="%h %cs %s" <commit>..main
   git -C ../gym-system-managment log --format="%h %cs %s" <commit>..main
   git -C ../arvoxlabs-web log --format="%h %cs %s" <commit>..main
   ```
   Arvox Gym trabaja con pull requests: cuenta solo lo que ya entró a `main`. No cambies la rama de ningún repositorio.
3. Quedate con lo que nota el usuario (funcionalidades, pantallas, reglas). Si un commit sugiere algo así y no tiene entrada, redactala vos con el formato de `novedades.md`, leyendo el `CLAUDE.md` o los documentos de esa app si hace falta entenderlo.

## 2. Proponer

Mostrale a Santiago, en una lista corta:

- **Novedades**: una línea por cada una, como la vería el usuario.
- **Página de Arvox Labs** (`../arvoxlabs-web/index.html`): qué texto cambiaría y por qué. Prometer solo lo que el producto hace hoy.
- **Guías y manuales**: la guía de Arvox Turnos (`../app-turnos/frontend/src/features/guide/`), los manuales de marca, la presentación de Arvox Turnos; solo si algo dejó de ser cierto o falta.
- **Materiales de venta** (`ventas/`): la guía de comunicación de Arvox Gym, su presentación y la guía de la demo, según la tabla «Mantenimiento» de `ventas/guia-comunicacion-arvox-gym.md`. Revisar siempre: algo que pasó de «Próximamente» a «Ya funciona», pantallas que cambiaron, precios o decisiones nuevas.
- **Contenido**: ideas de post para `instagram/planificacion.md`, marcando las que necesitan permiso de un cliente (BMC, sus alumnos, la nutricionista).

No cambies nada todavía. Preguntá qué aplicar.

## 3. Aplicar lo aprobado

- Cambios en la página o en un manual: hacelos, mirá el resultado en tamaño de celular (capturas) y commitealos en su repositorio, en español. El push lo hace Santiago.
- Cambios en el código de una app (por ejemplo, la guía de Arvox Turnos): solo si Santiago lo pide; seguí las reglas del `CLAUDE.md` de esa app (en Arvox Gym, en una rama aparte, nunca en `main`).
- Materiales de venta: actualizalos (regenerá la presentación si cambian pantallas o textos), cambiá la fecha de «Última actualización» de la guía y avisale a Santiago que suba la presentación de nuevo a Google Slides.
- Ideas de contenido: agregalas a `instagram/planificacion.md`.

## 4. Cerrar la revisión

En `novedades.md`: pasá las entradas a «Revisadas» (las más nuevas arriba) y actualizá «Última revisión» con la fecha y el último commit de `main` de cada repositorio. Commiteá en este repositorio.

# Demo de Arvox Gym

Para mostrar la app funcionando a un gimnasio interesado (y en la reunión con CEF). Dura 20 a 30 minutos, en el gimnasio o por videollamada.

**Siempre con la base de prueba `bmc_videos`**: alumnos, caja y planificaciones inventados. Nunca la base `bmc` local (tiene la caja real) ni producción.

## Antes de la reunión

En PowerShell, desde `C:\Users\santi\Documents\gym-system-managment`:

```powershell
docker compose up -d                     # PostgreSQL local

# Terminal 1: Django con la base de prueba
cd backend
.venv\Scripts\Activate.ps1
$env:DATABASE_URL = "postgres://bmc:bmc@localhost:5432/bmc_videos"
python manage.py runserver

# Terminal 2: el frontend (abre también en el celular, en el mismo Wi-Fi)
cd frontend
npm run dev:phone
```

- En la compu: `http://localhost:5173`. En el celular: la dirección `http://192.168.x.x:5173` que muestra `npm run dev:phone` (celular y compu en el mismo Wi-Fi).
- Comprobá que es la base de prueba: en el Dashboard aparecen los números de los videos (alumnos como «Ramiro Aguirre»), no los de BMC.
- Usuarios (contraseña `demo-bmc-123`): alumno `video018@example.com`, administrador y mostrador `admin@example.com`, entrenador `trainer@example.com`.
- Dejá abiertas las sesiones antes de empezar: alumno en el celular, administrador y entrenador en dos ventanas de la compu (una normal y una de incógnito).
- Abrí la caja del día antes, con un poco de efectivo inicial, para no hacerlo en vivo.

## Recorrido

1. **El alumno, en el celular** (5 min): Inicio (próximo turno y rutina), Reservar un turno, Mi plan (clases y vencimiento), Mi entrenamiento y «Completada», racha y ranking.
2. **El mostrador** (5 min): Caja → Vender plan (las clases se cargan y el cobro entra en la caja), Registrar gasto, Cerrar caja (esperado, real y diferencia).
3. **El profe** (5 min): Planificaciones → «Para renovar» y «Sin planificación», armar una con rutinas modelo, Turnos → quién viene hoy con su ficha.
4. **El dueño** (5 min): Dashboard del mes (ingresos por plan, forma de pago, gastos) e Informe semanal.
5. **Cierre** (5 min): cómo arrancamos (lo configuramos nosotros, los alumnos se registran solos), la marca propia y el precio. Presentación: `ventas/arvox-gym/Arvox-Gym.pptx` (gimnasio de una sede) o `ventas/cef/CEF-Arvox-Gym.pptx` (CEF).

## Qué no prometer

- **Mercado Pago:** está en desarrollo; decir «lo próximo», sin fecha.
- **Varias sedes, trail y liquidación entre socios (CEF):** son diseños, no están en la app. En la demo se muestra lo que ya funciona; lo de CEF va en su presentación.
- Fechas de arranque: dependen de la instalación para varios gimnasios (desde el segundo gimnasio no se abre otra instalación; ver `gym-system-managment/docs/plan_multisede.md`, bloque 0).

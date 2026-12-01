# Calendario de Adviento Digital 🎄

React + Vite + Tailwind. Sin backend: el progreso vive en el `localStorage` del celular.

## Probar en local
```bash
npm install && npm run dev
```

## Editar mensaje y regalos
Abre `src/config/calendarConfig.js` y cambia:
- `titulo` y `mensaje` (acepta emojis y saltos de línea con `\n`)
- `gifts`: 24 regalos (`id`, `titulo`, `descripcion`, `emoji`, `categoria`, `pista`)
- `mostrarNombresRestantes`: `true` muestra los regalos que faltan, `false` solo categoría y pista
- `pin`: PIN del panel admin (icono ❄ discreto en el pie de página)
- `year`: año del calendario (fechas en hora de Bogotá, UTC-5)

⚠️ No cambies el `id` de regalos ya entregados. Título, descripción y emoji sí se pueden editar sin problema.

## Subir a GitHub
```bash
git init && git add . && git commit -m "Calendario de adviento"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/calendario-adviento.git
git push -u origin main
```

## Desplegar gratis en Vercel
1. Entra a vercel.com e inicia sesión con GitHub.
2. **Add New → Project** y elige el repositorio.
3. Vercel detecta Vite solo (Build: `npm run build`, Output: `dist`). Pulsa **Deploy**.
4. Comparte la URL `https://tu-proyecto.vercel.app`.

## Actualizar el mensaje después
Edita `calendarConfig.js` directo en GitHub (icono del lápiz) → **Commit changes**. Vercel redespliega en segundos.
En el celular solo se guardan los IDs de regalos abiertos, el día y la fecha, así que **no se pierde nada**:
el texto siempre se lee del archivo actualizado.

## Respaldo
Panel admin → **Generar código** (Base64). Para restaurar en otro celular: panel admin → pegar el código → **Importar**.

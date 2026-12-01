// Bogotá es UTC-5 todo el año (sin horario de verano). No depende de la zona del dispositivo.
const OFFSET = 5 * 3600 * 1000

export function bogota(now = Date.now()) {
  const d = new Date(now - OFFSET)
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }
}
export const startMs = (year) => Date.UTC(year, 11, 1, 5)          // 1 dic 00:00 Bogotá
export function nextMidnight(now) {
  const { y, m, d } = bogota(now)
  return Date.UTC(y, m - 1, d + 1, 5)                               // 00:00 de mañana en Bogotá
}
// Cuántas casillas están desbloqueadas hoy (0 a 24)
export function unlockedDays(now, year, test) {
  if (test) return 24
  if (now < startMs(year)) return 0
  const b = bogota(now)
  return b.y > year ? 24 : Math.min(b.d, 24)
}
export function hms(ms) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const p = (n) => String(n).padStart(2, '0')
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`
}
export const fmtDate = (iso) =>
  new Date(iso).toLocaleString('es-CO', { timeZone: 'America/Bogota', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })

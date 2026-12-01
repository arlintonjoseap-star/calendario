// Solo se guarda progreso: { opened: { [dia]: { giftId, openedAt } } }.
// Los textos de los regalos se leen siempre de calendarConfig.js, así que editarlos nunca daña el progreso.
const K = { progress: 'adviento:progress:v1', msg: 'adviento:msg', test: 'adviento:test' }
const read = (k) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} }

export function loadProgress() {
  try {
    const p = JSON.parse(read(K.progress))
    if (p && typeof p.opened === 'object') return p
  } catch {}
  return { opened: {} }
}
export const saveProgress = (p) => write(K.progress, JSON.stringify(p))
export const loadMsg = () => read(K.msg)
export const saveMsg = (m) => write(K.msg, m)
export const loadTest = () => read(K.test) === '1'
export const saveTest = (t) => write(K.test, t ? '1' : null)
export const resetAll = () => Object.values(K).forEach((k) => write(k, null))

export const exportCode = (p) => btoa(unescape(encodeURIComponent(JSON.stringify({ v: 1, opened: p.opened }))))
export function importCode(code) {
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob(code.trim()))))
    if (o.v !== 1 || typeof o.opened !== 'object') return null
    for (const [day, e] of Object.entries(o.opened)) {
      const n = Number(day)
      if (!(n >= 1 && n <= 24) || e.giftId == null || !e.openedAt) return null
    }
    return { opened: o.opened }
  } catch { return null }
}

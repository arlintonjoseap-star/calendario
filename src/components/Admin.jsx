import { useState } from 'react'
import { X } from 'lucide-react'
import { config } from '../config/calendarConfig'
import { exportCode, importCode } from '../lib/storage'

const Section = ({ title, children }) => (
  <section className="mt-5">
    <h3 className="mb-2 font-display text-lg font-bold text-gold">{title}</h3>
    {children}
  </section>
)
const btn = 'rounded-xl px-4 py-2.5 text-sm font-bold'

export default function Admin({ onClose, msgOverride, setMsg, test, setTest, progress, setProgress, onReset }) {
  const [pin, setPin] = useState('')
  const [ok, setOk] = useState(false)
  const [draft, setDraft] = useState(msgOverride ?? config.mensaje)
  const [code, setCode] = useState('')
  const [note, setNote] = useState('')
  const [confirm, setConfirm] = useState(0)

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-3 sm:items-center" onClick={onClose}>
      <div className="glass pop max-h-[90dvh] w-full max-w-md overflow-y-auto bg-pine-800/95 p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Panel de administración</h2>
          <button onClick={onClose} aria-label="Cerrar" className="p-2"><X size={20} /></button>
        </div>

        {!ok ? (
          <div className="mt-4">
            <input type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN"
              className="w-full rounded-xl bg-black/30 p-3 text-center text-lg tracking-widest outline-none focus:ring-2 focus:ring-gold" />
            <button onClick={() => (pin === config.pin ? setOk(true) : setNote('PIN incorrecto'))} className={`${btn} mt-3 w-full bg-gold text-pine-900`}>Entrar</button>
            {note && <p className="mt-2 text-center text-sm text-red-300">{note}</p>}
          </div>
        ) : (
          <>
            <Section title="Mensaje principal">
              <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={5} className="w-full rounded-xl bg-black/30 p-3 outline-none focus:ring-2 focus:ring-gold" />
              <div className="mt-2 flex gap-2">
                <button onClick={() => { setMsg(draft); setNote('Mensaje guardado') }} className={`${btn} flex-1 bg-gold text-pine-900`}>Guardar</button>
                <button onClick={() => { setMsg(null); setDraft(config.mensaje); setNote('Mensaje restaurado') }} className={`${btn} flex-1 bg-white/10`}>Usar el del archivo</button>
              </div>
            </Section>

            <Section title="Modo pruebas">
              <label className="flex items-center justify-between rounded-xl bg-black/20 p-3">
                <span className="text-sm">Abrir sin esperar fechas ni countdown</span>
                <input type="checkbox" checked={test} onChange={(e) => setTest(e.target.checked)} className="h-5 w-5 accent-yellow-400" />
              </label>
            </Section>

            <Section title="Respaldo del progreso">
              <button onClick={() => setCode(exportCode(progress))} className={`${btn} w-full bg-white/10`}>Generar código</button>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={3} placeholder="Pega aquí un código para importar"
                className="mt-2 w-full break-all rounded-xl bg-black/30 p-3 text-xs outline-none focus:ring-2 focus:ring-gold" />
              <div className="mt-2 flex gap-2">
                <button onClick={() => navigator.clipboard?.writeText(code).then(() => setNote('Código copiado'))} className={`${btn} flex-1 bg-white/10`}>Copiar</button>
                <button onClick={() => { const p = importCode(code); if (p) { setProgress(p); setNote('Progreso importado') } else setNote('Código no válido') }} className={`${btn} flex-1 bg-gold text-pine-900`}>Importar</button>
              </div>
            </Section>

            <Section title="Reiniciar calendario">
              {confirm === 0 && <button onClick={() => setConfirm(1)} className={`${btn} w-full bg-red-500/20 text-red-200`}>Reiniciar calendario</button>}
              {confirm === 1 && <button onClick={() => setConfirm(2)} className={`${btn} w-full bg-red-500/40`}>¿Seguro? Se borra todo el progreso</button>}
              {confirm === 2 && <button onClick={() => { onReset(); setConfirm(0); setCode(''); setNote('Calendario reiniciado') }} className={`${btn} w-full bg-red-600`}>Sí, borrar todo ahora</button>}
              {confirm > 0 && <button onClick={() => setConfirm(0)} className="mt-2 w-full text-sm text-white/60">Cancelar</button>}
            </Section>
            {note && <p className="mt-3 text-center text-sm text-gold-soft">{note}</p>}
          </>
        )}
      </div>
    </div>
  )
}

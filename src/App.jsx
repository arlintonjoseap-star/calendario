import { useEffect, useMemo, useState } from 'react'
import confetti from 'canvas-confetti'
import { Lock, Snowflake } from 'lucide-react'
import { config } from './config/calendarConfig'
import { bogota, startMs, nextMidnight, unlockedDays, hms, fmtDate } from './lib/time'
import { loadProgress, saveProgress, loadMsg, saveMsg, loadTest, saveTest, resetAll } from './lib/storage'
import Snow from './components/Snow'
import GiftModal from './components/GiftModal'
import Admin from './components/Admin'

const FALLBACK = { titulo: 'Regalo sorpresa', descripcion: '', emoji: '🎁', categoria: '', pista: '' }

export default function App() {
  const [progress, setProgressState] = useState(loadProgress)
  const [msgOverride, setMsgState] = useState(loadMsg)
  const [test, setTestState] = useState(loadTest)
  const [now, setNow] = useState(Date.now())
  const [drawing, setDrawing] = useState(false)
  const [modal, setModal] = useState(null)
  const [tab, setTab] = useState('got')
  const [admin, setAdmin] = useState(false)

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const setProgress = (p) => { saveProgress(p); setProgressState(p) }
  const setMsg = (m) => { saveMsg(m); setMsgState(m) }
  const setTest = (t) => { saveTest(t); setTestState(t) }
  const reset = () => { resetAll(); setProgressState({ opened: {} }); setMsgState(null); setTestState(false) }

  const gifts = useMemo(() => Object.fromEntries(config.gifts.map((g) => [String(g.id), g])), [])
  const giftOf = (id) => gifts[String(id)] || FALLBACK
  const opened = progress.opened
  const count = Object.keys(opened).length
  const unlocked = unlockedDays(now, config.year, test)
  const finished = count >= 24
  const canOpen = !finished && count < unlocked
  const used = new Set(Object.values(opened).map((o) => String(o.giftId)))
  const remaining = config.gifts.filter((g) => !used.has(String(g.id)))
  const free = Array.from({ length: unlocked }, (_, i) => i + 1).filter((d) => !opened[d])
  const today = Math.min(bogota(now).d, 24)
  const targetDay = free.includes(today) ? today : free[0]
  const waitingStart = unlocked === 0
  const countdown = hms((waitingStart ? startMs(config.year) : nextMidnight(now)) - now)

  const open = (day) => {
    if (drawing || !canOpen || opened[day] || day > unlocked || !remaining.length) return
    setDrawing(true)
    setTimeout(() => {
      const g = remaining[Math.floor(Math.random() * remaining.length)]
      const entry = { giftId: g.id, openedAt: new Date().toISOString() }
      setProgress({ ...progress, opened: { ...opened, [day]: entry } })
      setDrawing(false)
      setModal({ day, ...entry })
      confetti({ particleCount: 140, spread: 85, origin: { y: 0.6 }, colors: ['#e8b84b', '#f6dc9c', '#ffffff', '#c0392b', '#2e8b57'] })
    }, 1500)
  }
  const showModal = modal && { ...modal, gift: giftOf(modal.giftId) }
  const gotList = Object.entries(opened).sort((a, b) => a[0] - b[0])

  return (
    <div className="relative mx-auto min-h-dvh max-w-xl px-4 pb-10 pt-[max(1rem,env(safe-area-inset-top))]">
      <Snow />
      <main className="relative z-10">
        <header className="glass p-5 text-center">
          <h1 className="font-display text-3xl font-bold text-gold">{config.titulo}</h1>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-white/90">{msgOverride ?? config.mensaje}</p>
        </header>

        <section className="glass mt-4 p-5 text-center">
          {finished ? (
            <>
              <div className="text-5xl">🎄🎉🎁</div>
              <h2 className="mt-2 font-display text-2xl font-bold text-gold">¡Abriste los 24 regalos!</h2>
              <p className="mt-1 text-white/80">Feliz Navidad. Gracias por acompañarme todo diciembre.</p>
            </>
          ) : (
            <>
              <p className="text-sm text-gold-soft">
                {waitingStart ? 'El calendario empieza el 1 de diciembre' : canOpen ? 'Tienes un regalo esperando' : 'Próximo regalo en'}
              </p>
              {!canOpen && <p className="mt-1 font-mono text-4xl font-bold tabular-nums">{countdown}</p>}
              <button disabled={!canOpen || drawing} onClick={() => open(targetDay)}
                className={`mt-3 w-full rounded-2xl py-4 text-lg font-bold transition ${canOpen ? 'pulse-gold bg-gold text-pine-900' : 'bg-white/10 text-white/50'}`}>
                {canOpen ? 'Abrir regalo de hoy' : waitingStart ? 'Todavía no' : 'Ya abriste el de hoy'}
              </button>
              {test && <p className="mt-2 text-xs text-gold-soft">Modo pruebas activo</p>}
            </>
          )}
        </section>

        <section className="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
          {Array.from({ length: 24 }, (_, i) => i + 1).map((d) => {
            const o = opened[d]
            const avail = !o && canOpen && d <= unlocked
            const base = 'relative flex aspect-square items-center justify-center rounded-2xl border text-sm font-bold'
            if (o) return (
              <button key={d} onClick={() => setModal({ day: d, ...o })} className={`${base} border-gold/60 bg-gold/15`} aria-label={`Casilla ${d}, abierta`}>
                <span className="text-3xl">{giftOf(o.giftId).emoji}</span>
                <span className="absolute left-1.5 top-1 text-[11px] text-gold-soft">{d}</span>
              </button>
            )
            if (avail) return (
              <button key={d} onClick={() => open(d)} className={`${base} pulse-gold border-gold bg-gold/25 text-xl text-gold-soft`} aria-label={`Abrir casilla ${d}`}>{d}</button>
            )
            return (
              <div key={d} className={`${base} border-white/10 bg-white/5 text-white/40`} aria-label={`Casilla ${d}, bloqueada`}>
                {d}<Lock size={12} className="absolute bottom-1.5 right-1.5" />
              </div>
            )
          })}
        </section>

        <section className="glass mt-5 p-4">
          <div className="flex gap-2" role="tablist">
            {[['got', `Mis regalos (${count})`], ['left', `Aún pueden salir (${remaining.length})`]].map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`flex-1 rounded-xl px-2 py-2.5 text-sm font-bold ${tab === k ? 'bg-gold text-pine-900' : 'bg-white/10'}`}>{label}</button>
            ))}
          </div>
          <ul className="mt-3 space-y-2">
            {tab === 'got' && (gotList.length === 0
              ? <li className="p-3 text-center text-white/60">Abre tu primera casilla para ver tu regalo aquí.</li>
              : gotList.map(([d, o]) => { const g = giftOf(o.giftId); return (
                <li key={d} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
                  <span className="text-3xl">{g.emoji}</span>
                  <div className="min-w-0">
                    <p className="font-bold">{g.titulo}</p>
                    <p className="text-xs text-gold-soft">Casilla {d} · {fmtDate(o.openedAt)}</p>
                  </div>
                </li>) }))}
            {tab === 'left' && remaining.map((g) => (
              <li key={g.id} className="flex items-center gap-3 rounded-xl bg-black/20 p-3">
                <span className="text-3xl">{config.mostrarNombresRestantes ? g.emoji : '❔'}</span>
                <div className="min-w-0">
                  <p className="font-bold">{config.mostrarNombresRestantes ? g.titulo : g.categoria}</p>
                  {!config.mostrarNombresRestantes && <p className="text-xs text-gold-soft">Pista: {g.pista}</p>}
                </div>
              </li>
            ))}
            {tab === 'left' && remaining.length === 0 && <li className="p-3 text-center text-white/60">No queda ningún regalo en la bolsa.</li>}
          </ul>
        </section>

        <footer className="mt-6 flex justify-center">
          <button onClick={() => setAdmin(true)} aria-label="Administración" className="p-3 text-white/25 hover:text-white/60"><Snowflake size={18} /></button>
        </footer>
      </main>

      {drawing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="shake text-8xl">🎁</div>
        </div>
      )}
      {showModal && <GiftModal {...showModal} onClose={() => setModal(null)} />}
      {admin && <Admin onClose={() => setAdmin(false)} msgOverride={msgOverride} setMsg={setMsg} test={test} setTest={setTest}
        progress={progress} setProgress={setProgress} onReset={reset} />}
    </div>
  )
}

import { X } from 'lucide-react'
import { fmtDate } from '../lib/time'

export default function GiftModal({ gift, day, openedAt, onClose }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-4 sm:items-center" onClick={onClose}>
      <div className="glass pop relative w-full max-w-sm bg-pine-800/90 p-6 text-center" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Cerrar" className="absolute right-3 top-3 rounded-full p-2 text-white/70 hover:text-white"><X size={20} /></button>
        <p className="text-sm text-gold-soft">Casilla {day} · {fmtDate(openedAt)}</p>
        <div className="my-3 text-7xl">{gift.emoji}</div>
        <h2 className="font-display text-2xl font-bold text-gold">{gift.titulo}</h2>
        <p className="mt-2 whitespace-pre-line text-white/85">{gift.descripcion}</p>
        <button onClick={onClose} className="mt-5 w-full rounded-xl bg-gold py-3 font-bold text-pine-900">¡Gracias!</button>
      </div>
    </div>
  )
}

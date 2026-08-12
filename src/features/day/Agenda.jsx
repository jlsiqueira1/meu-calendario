import { ESTILO_EVENTO } from '../calendar/eventoEstilos.js'

export default function Agenda({ eventos, descanso }) {
  if (descanso) {
    return <p className="text-sm text-slate-500">Dia de descanso. Sem compromissos fixos.</p>
  }

  if (eventos.length === 0) {
    return <p className="text-sm text-slate-500">Nenhum compromisso fixo hoje.</p>
  }

  return (
    <ul className="space-y-2">
      {eventos.map((evento) => (
        <li key={evento.tipo} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ESTILO_EVENTO[evento.tipo].cor}`} />
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-700">{evento.label}</p>
            {evento.inicio && (
              <p className="text-xs text-slate-400">{evento.inicio} – {evento.fim}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

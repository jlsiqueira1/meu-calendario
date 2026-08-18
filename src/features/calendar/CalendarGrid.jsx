import { Link } from 'react-router-dom'
import { DIAS_SEMANA_ABREV, ehHoje, paraISODate } from '../../lib/date.js'
import { getDiaInfo } from '../../lib/rotina.js'
import { ESTILO_EVENTO } from './eventoEstilos.js'

export default function CalendarGrid({ semanas, mesAtual, overrides, datasComRegistro }) {
  return (
    <div>
      <div className="grid grid-cols-7 text-center text-xs font-medium text-slate-400 mb-1">
        {DIAS_SEMANA_ABREV.map((dia) => (
          <div key={dia} className="py-1">{dia}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {semanas.map((semana) =>
          semana.map((dia) => {
            const doMesAtual = dia.getMonth() === mesAtual
            const info = getDiaInfo(dia, overrides)
            const iso = paraISODate(dia)

            return (
              <Link
                key={iso}
                to={`/dia/${iso}`}
                className={`relative min-h-16 rounded-lg p-1 flex flex-col items-center gap-1 border transition-colors ${
                  doMesAtual ? 'bg-white border-slate-200' : 'bg-slate-50 border-transparent text-slate-300'
                } ${ehHoje(dia) ? 'ring-2 ring-slate-800' : ''}`}
              >
                {datasComRegistro.has(iso) && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-slate-800" aria-hidden="true" />
                )}
                <span className={`text-sm ${doMesAtual ? 'text-slate-700' : 'text-slate-300'}`}>
                  {dia.getDate()}
                </span>
                <div className="flex flex-wrap justify-center gap-0.5">
                  {info.eventos.map((evento) => (
                    <span
                      key={evento.tipo}
                      title={evento.label}
                      className={`w-3.5 h-3.5 rounded-full text-[9px] leading-[14px] text-white ${ESTILO_EVENTO[evento.tipo].cor}`}
                    >
                      {ESTILO_EVENTO[evento.tipo].letra}
                    </span>
                  ))}
                  {info.descanso && <span className="text-[9px] text-slate-400">desc.</span>}
                </div>
              </Link>
            )
          })
        )}
      </div>
    </div>
  )
}

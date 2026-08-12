import { Link, useParams } from 'react-router-dom'
import { deISODate, DIAS_SEMANA_ABREV, MESES } from '../../lib/date.js'
import { getDiaInfo } from '../../lib/rotina.js'
import { useRotinaOverrides } from '../../hooks/useRotinaOverrides.js'
import { rotinaPadrao } from '../../config/rotina.js'
import Agenda from './Agenda.jsx'
import MealPlan from './MealPlan.jsx'
import Checklist from './Checklist.jsx'
import { ITENS_CHECKLIST_BASE } from './checklistItens.js'

export default function DayPage() {
  const { data: dataISO } = useParams()
  const { overrides } = useRotinaOverrides()

  if (overrides === null) {
    return <p className="text-sm text-slate-400 p-4 text-center">Carregando…</p>
  }

  const data = deISODate(dataISO)
  const info = getDiaInfo(data, overrides)

  const eventoTreino = info.eventos.find((e) => ['academia', 'boxe', 'livre'].includes(e.tipo))
  const ehDiaDeTreino = info.eventos.some((e) => e.tipo === 'academia' || e.tipo === 'boxe')

  const itensChecklist = info.descanso
    ? ITENS_CHECKLIST_BASE
    : [
        {
          chave: 'treino',
          label: eventoTreino ? `Treino do dia feito — ${eventoTreino.label}` : 'Treino do dia feito',
        },
        ...ITENS_CHECKLIST_BASE,
      ]

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="px-4 pt-6 pb-3 max-w-md mx-auto">
        <Link to="/" className="text-sm text-slate-500">‹ Voltar ao calendário</Link>
        <h1 className="text-lg font-bold text-slate-800 mt-2">
          {DIAS_SEMANA_ABREV[data.getDay()][0].toUpperCase() + DIAS_SEMANA_ABREV[data.getDay()].slice(1)}
          , {data.getDate()} de {MESES[data.getMonth()]}
        </h1>
      </header>

      <main className="px-4 max-w-md mx-auto space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-slate-500 mb-2">Agenda do dia</h2>
          <Agenda eventos={info.eventos} descanso={info.descanso} />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-500 mb-2">Refeições e metas</h2>
          <MealPlan
            refeicoes={rotinaPadrao.dieta.refeicoes}
            metas={rotinaPadrao.dieta.metas}
            ehDiaDeTreino={ehDiaDeTreino}
          />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-slate-500 mb-2">Checklist do dia</h2>
          <Checklist dataISO={dataISO} itens={itensChecklist} />
        </section>
      </main>
    </div>
  )
}

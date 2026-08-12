import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { inicioDaSemana, paraISODate } from '../../lib/date.js'
import { calcularResumo } from '../../lib/progresso.js'
import { getTodosOsChecklists } from '../../lib/storage/checklistRepository.js'
import { addWeightEntry, listWeightEntries } from '../../lib/storage/weightRepository.js'
import { useRotinaOverrides } from '../../hooks/useRotinaOverrides.js'
import WeightChart from './WeightChart.jsx'

function CardResumo({ titulo, resumo }) {
  return (
    <div className="rounded-lg bg-white border border-slate-200 p-4">
      <p className="text-xs font-medium text-slate-500">{titulo}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{resumo.porcentagem}%</p>
      <p className="text-xs text-slate-400 mt-1">
        {resumo.treinosFeitos}/{resumo.treinosEsperados} treinos · {resumo.feito}/{resumo.esperado} metas
      </p>
    </div>
  )
}

export default function ProgressPage() {
  const { overrides } = useRotinaOverrides()
  const [checklists, setChecklists] = useState(null)
  const [pesos, setPesos] = useState(null)
  const [novoPeso, setNovoPeso] = useState('')
  const [dataNovoPeso, setDataNovoPeso] = useState(() => paraISODate(new Date()))

  useEffect(() => {
    getTodosOsChecklists().then(setChecklists)
    listWeightEntries().then(setPesos)
  }, [])

  async function registrarPeso(evento) {
    evento.preventDefault()
    const kg = Number(novoPeso.replace(',', '.'))
    if (!kg || kg <= 0) return
    const atualizada = await addWeightEntry(dataNovoPeso, kg)
    setPesos(atualizada)
    setNovoPeso('')
  }

  const carregando = overrides === null || checklists === null || pesos === null

  const hoje = new Date()
  const resumoSemana = carregando
    ? null
    : calcularResumo(inicioDaSemana(hoje), hoje, checklists, overrides)
  const resumoMes = carregando
    ? null
    : calcularResumo(new Date(hoje.getFullYear(), hoje.getMonth(), 1), hoje, checklists, overrides)

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="px-4 pt-6 pb-3 max-w-md mx-auto">
        <Link to="/" className="text-sm text-slate-500">‹ Voltar ao calendário</Link>
        <h1 className="text-lg font-bold text-slate-800 mt-2">Resumo de progresso</h1>
      </header>

      <main className="px-4 max-w-md mx-auto space-y-6">
        {carregando ? (
          <p className="text-sm text-slate-400 py-8 text-center">Carregando…</p>
        ) : (
          <>
            <section className="grid grid-cols-2 gap-3">
              <CardResumo titulo="Esta semana" resumo={resumoSemana} />
              <CardResumo titulo="Este mês" resumo={resumoMes} />
            </section>

            <section>
              <h2 className="text-sm font-semibold text-slate-500 mb-2">Evolução do peso</h2>
              <div className="rounded-lg bg-white border border-slate-200 p-3">
                <WeightChart entradas={pesos} />
              </div>

              <form onSubmit={registrarPeso} className="mt-3 flex gap-2">
                <input
                  type="date"
                  value={dataNovoPeso}
                  onChange={(e) => setDataNovoPeso(e.target.value)}
                  className="flex-1 min-w-0 rounded-lg border border-slate-200 px-2 py-2 text-sm"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  placeholder="kg"
                  value={novoPeso}
                  onChange={(e) => setNovoPeso(e.target.value)}
                  className="w-20 rounded-lg border border-slate-200 px-2 py-2 text-sm"
                />
                <button type="submit" className="rounded-lg bg-slate-800 text-white px-3 text-sm font-medium">
                  Salvar
                </button>
              </form>

              {pesos.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {[...pesos].reverse().slice(0, 6).map((entrada) => (
                    <li key={entrada.date} className="flex justify-between text-sm text-slate-500 px-1">
                      <span>{entrada.date.split('-').reverse().join('/')}</span>
                      <span className="font-medium text-slate-700">{entrada.kg}kg</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

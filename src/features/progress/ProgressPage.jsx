import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { inicioDaSemana, paraISODate } from '../../lib/date.js'
import { calcularResumoRegistros, mergeEntradasPeso } from '../../lib/progresso.js'
import { listarRegistros } from '../../lib/storage/registroRepository.js'
import { addWeightEntry, listWeightEntries } from '../../lib/storage/weightRepository.js'
import { useRotinaOverrides } from '../../hooks/useRotinaOverrides.js'
import WeightChart from './WeightChart.jsx'

function CardResumo({ titulo, resumo }) {
  const porcentagem =
    resumo.diasNoPeriodo === 0 ? 0 : Math.round((resumo.diasComRegistro / resumo.diasNoPeriodo) * 100)

  return (
    <div className="rounded-lg bg-white border border-slate-200 p-4">
      <p className="text-xs font-medium text-slate-500">{titulo}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{porcentagem}%</p>
      <p className="text-xs text-slate-400 mt-1">
        {resumo.diasComRegistro}/{resumo.diasNoPeriodo} dias · {resumo.treinosRegistrados}/{resumo.treinosEsperados} treinos
      </p>
      {(resumo.mediaKcal !== null || resumo.mediaProteina !== null) && (
        <p className="text-xs text-slate-400">
          méd. {resumo.mediaKcal !== null ? `${resumo.mediaKcal.toLocaleString('pt-BR')}kcal` : '—'} ·{' '}
          {resumo.mediaProteina !== null ? `${resumo.mediaProteina}g proteína` : '—'}
        </p>
      )}
    </div>
  )
}

export default function ProgressPage() {
  const { overrides } = useRotinaOverrides()
  const [registros, setRegistros] = useState(null)
  const [pesos, setPesos] = useState(null)
  const [novoPeso, setNovoPeso] = useState('')
  const [dataNovoPeso, setDataNovoPeso] = useState(() => paraISODate(new Date()))

  useEffect(() => {
    listarRegistros().then(setRegistros)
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

  const carregando = overrides === null || registros === null || pesos === null

  const hoje = new Date()
  const resumoSemana = carregando
    ? null
    : calcularResumoRegistros(inicioDaSemana(hoje), hoje, registros, overrides)
  const resumoMes = carregando
    ? null
    : calcularResumoRegistros(new Date(hoje.getFullYear(), hoje.getMonth(), 1), hoje, registros, overrides)
  const pesosParaGrafico = carregando ? [] : mergeEntradasPeso(pesos, registros)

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
                <WeightChart entradas={pesosParaGrafico} />
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Inclui o peso registrado no dia (quando preenchido) e as pesagens abaixo.
              </p>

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

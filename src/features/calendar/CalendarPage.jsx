import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { comMeses, matrizDoMes, MESES } from '../../lib/date.js'
import { useRotinaOverrides } from '../../hooks/useRotinaOverrides.js'
import { listarRegistros } from '../../lib/storage/registroRepository.js'
import CalendarGrid from './CalendarGrid.jsx'
import { ESTILO_EVENTO } from './eventoEstilos.js'

export default function CalendarPage() {
  const [mesVisivel, setMesVisivel] = useState(() => {
    const hoje = new Date()
    return new Date(hoje.getFullYear(), hoje.getMonth(), 1)
  })
  const { overrides } = useRotinaOverrides()
  const [datasComRegistro, setDatasComRegistro] = useState(null)

  useEffect(() => {
    listarRegistros().then((registros) => setDatasComRegistro(new Set(Object.keys(registros))))
  }, [])

  const semanas = matrizDoMes(mesVisivel.getFullYear(), mesVisivel.getMonth())

  return (
    <div className="min-h-screen bg-slate-50 pb-8">
      <header className="px-4 pt-6 pb-3 flex items-center justify-between max-w-md mx-auto">
        <div>
          <h1 className="text-lg font-bold text-slate-800">Minha Rotina</h1>
          <p className="text-sm text-slate-500">
            {MESES[mesVisivel.getMonth()][0].toUpperCase() + MESES[mesVisivel.getMonth()].slice(1)} de{' '}
            {mesVisivel.getFullYear()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setMesVisivel((m) => comMeses(m, -1))}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600"
            aria-label="Mês anterior"
          >
            ‹
          </button>
          <button
            onClick={() => setMesVisivel((m) => comMeses(m, 1))}
            className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600"
            aria-label="Próximo mês"
          >
            ›
          </button>
          <Link
            to="/configuracoes"
            className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center"
            aria-label="Editar rotina"
          >
            ⚙
          </Link>
        </div>
      </header>

      <main className="px-4 max-w-md mx-auto">
        {overrides === null || datasComRegistro === null ? (
          <p className="text-sm text-slate-400 py-8 text-center">Carregando…</p>
        ) : (
          <>
            <CalendarGrid
              semanas={semanas}
              mesAtual={mesVisivel.getMonth()}
              overrides={overrides}
              datasComRegistro={datasComRegistro}
            />

            <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
              {Object.entries(ESTILO_EVENTO).map(([tipo, estilo]) => (
                <div key={tipo} className="flex items-center gap-1">
                  <span className={`w-3 h-3 rounded-full ${estilo.cor}`} />
                  {estilo.nome}
                </div>
              ))}
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-slate-800" />
                Dia com registro
              </div>
            </div>

            <Link
              to="/progresso"
              className="mt-6 block text-center rounded-lg bg-slate-800 text-white py-2 text-sm font-medium"
            >
              Ver resumo de progresso
            </Link>
          </>
        )}
      </main>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRotinaOverrides } from '../../hooks/useRotinaOverrides.js'
import { mergeRotina } from '../../lib/rotina.js'

function Campo({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      {children}
    </label>
  )
}

const classeInput = 'mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm'

export default function SettingsPage() {
  const { overrides, salvar } = useRotinaOverrides()
  const [form, setForm] = useState(null)
  const [salvo, setSalvo] = useState(false)

  useEffect(() => {
    if (overrides === null) return
    const rotina = mergeRotina(overrides)
    setForm({
      aulaInicio: rotina.aulas.inicio,
      aulaFim: rotina.aulas.fim,
      trabalhoInicio: rotina.trabalho.inicio,
      trabalhoFim: rotina.trabalho.fim,
      academiaInicio: rotina.academia.inicio,
      academiaFim: rotina.academia.fim,
      treinoSegunda: rotina.academia.treinos[1] ?? '',
      treinoQuarta: rotina.academia.treinos[3] ?? '',
      treinoSexta: rotina.academia.treinos[5] ?? '',
    })
  }, [overrides])

  function atualizarCampo(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }))
    setSalvo(false)
  }

  async function salvarFormulario(evento) {
    evento.preventDefault()
    await salvar({
      aulas: { inicio: form.aulaInicio, fim: form.aulaFim },
      trabalho: { inicio: form.trabalhoInicio, fim: form.trabalhoFim },
      academia: {
        inicio: form.academiaInicio,
        fim: form.academiaFim,
        treinos: { 1: form.treinoSegunda, 3: form.treinoQuarta, 5: form.treinoSexta },
      },
    })
    setSalvo(true)
  }

  async function restaurarPadrao() {
    await salvar({})
    setSalvo(true)
  }

  if (form === null) {
    return <p className="text-sm text-slate-400 p-4 text-center">Carregando…</p>
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="px-4 pt-6 pb-3 max-w-md mx-auto">
        <Link to="/" className="text-sm text-slate-500">‹ Voltar ao calendário</Link>
        <h1 className="text-lg font-bold text-slate-800 mt-2">Editar rotina</h1>
        <p className="text-xs text-slate-400 mt-1">
          Os horários e treinos abaixo valem para os dias em que já acontecem (faculdade
          seg–sex, trabalho seg–qui, academia seg/qua/sex).
        </p>
      </header>

      <main className="px-4 max-w-md mx-auto">
        <form onSubmit={salvarFormulario} className="space-y-5">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-500">Faculdade</h2>
            <div className="flex gap-2">
              <Campo label="Início">
                <input type="time" value={form.aulaInicio} onChange={(e) => atualizarCampo('aulaInicio', e.target.value)} className={classeInput} />
              </Campo>
              <Campo label="Fim">
                <input type="time" value={form.aulaFim} onChange={(e) => atualizarCampo('aulaFim', e.target.value)} className={classeInput} />
              </Campo>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-500">Trabalho</h2>
            <div className="flex gap-2">
              <Campo label="Início">
                <input type="time" value={form.trabalhoInicio} onChange={(e) => atualizarCampo('trabalhoInicio', e.target.value)} className={classeInput} />
              </Campo>
              <Campo label="Fim">
                <input type="time" value={form.trabalhoFim} onChange={(e) => atualizarCampo('trabalhoFim', e.target.value)} className={classeInput} />
              </Campo>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-500">Academia</h2>
            <div className="flex gap-2">
              <Campo label="Início">
                <input type="time" value={form.academiaInicio} onChange={(e) => atualizarCampo('academiaInicio', e.target.value)} className={classeInput} />
              </Campo>
              <Campo label="Fim">
                <input type="time" value={form.academiaFim} onChange={(e) => atualizarCampo('academiaFim', e.target.value)} className={classeInput} />
              </Campo>
            </div>
            <Campo label="Treino de segunda">
              <input type="text" value={form.treinoSegunda} onChange={(e) => atualizarCampo('treinoSegunda', e.target.value)} className={classeInput} />
            </Campo>
            <Campo label="Treino de quarta">
              <input type="text" value={form.treinoQuarta} onChange={(e) => atualizarCampo('treinoQuarta', e.target.value)} className={classeInput} />
            </Campo>
            <Campo label="Treino de sexta">
              <input type="text" value={form.treinoSexta} onChange={(e) => atualizarCampo('treinoSexta', e.target.value)} className={classeInput} />
            </Campo>
          </section>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="flex-1 rounded-lg bg-slate-800 text-white py-2.5 text-sm font-medium">
              Salvar rotina
            </button>
            <button type="button" onClick={restaurarPadrao} className="rounded-lg border border-slate-200 text-slate-500 px-3 text-sm">
              Restaurar padrão
            </button>
          </div>

          {salvo && <p className="text-sm text-emerald-600 text-center">Rotina atualizada ✓</p>}
        </form>
      </main>
    </div>
  )
}

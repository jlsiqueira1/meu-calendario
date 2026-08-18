import { rotinaPadrao } from '../../config/rotina.js'
import { novaRefeicaoExtra } from '../../lib/registro.js'

const MOLDE_POR_NOME = Object.fromEntries(
  rotinaPadrao.dieta.refeicoes.map((refeicao) => [refeicao.nome, refeicao.descricao])
)

function paraNumeroOuNulo(valor) {
  if (valor === '') return null
  const numero = Number(valor)
  return Number.isNaN(numero) ? null : numero
}

export default function RefeicoesRegistro({ refeicoes, atualizar }) {
  function atualizarRefeicao(id, campo, valor) {
    atualizar((atual) => ({
      ...atual,
      refeicoes: atual.refeicoes.map((r) => (r.id === id ? { ...r, [campo]: valor } : r)),
    }))
  }

  function removerRefeicao(id) {
    atualizar((atual) => ({ ...atual, refeicoes: atual.refeicoes.filter((r) => r.id !== id) }))
  }

  function adicionarExtra() {
    atualizar((atual) => ({ ...atual, refeicoes: [...atual.refeicoes, novaRefeicaoExtra()] }))
  }

  return (
    <div className="space-y-3">
      {refeicoes.map((refeicao) => (
        <div key={refeicao.id} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            {refeicao.extra ? (
              <input
                type="text"
                value={refeicao.nome}
                onChange={(e) => atualizarRefeicao(refeicao.id, 'nome', e.target.value)}
                className="text-sm font-medium text-slate-700 border-b border-dashed border-slate-300 focus:outline-none flex-1"
              />
            ) : (
              <p className="text-sm font-medium text-slate-700">{refeicao.nome}</p>
            )}
            {refeicao.extra && (
              <button
                type="button"
                onClick={() => removerRefeicao(refeicao.id)}
                className="text-slate-400 text-sm px-1"
                aria-label={`Remover ${refeicao.nome}`}
              >
                ✕
              </button>
            )}
          </div>

          <textarea
            value={refeicao.descricao}
            onChange={(e) => atualizarRefeicao(refeicao.id, 'descricao', e.target.value)}
            placeholder={MOLDE_POR_NOME[refeicao.nome] ?? 'O que você comeu?'}
            rows={2}
            className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm resize-none"
          />

          <div className="flex gap-2">
            <label className="flex-1 text-xs text-slate-400">
              kcal
              <input
                type="number"
                inputMode="numeric"
                value={refeicao.kcal ?? ''}
                onChange={(e) => atualizarRefeicao(refeicao.id, 'kcal', paraNumeroOuNulo(e.target.value))}
                className="mt-0.5 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-700"
              />
            </label>
            <label className="flex-1 text-xs text-slate-400">
              proteína (g)
              <input
                type="number"
                inputMode="numeric"
                value={refeicao.proteina ?? ''}
                onChange={(e) => atualizarRefeicao(refeicao.id, 'proteina', paraNumeroOuNulo(e.target.value))}
                className="mt-0.5 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-700"
              />
            </label>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={adicionarExtra}
        className="w-full rounded-lg border border-dashed border-slate-300 text-slate-500 text-sm py-2"
      >
        + Adicionar refeição extra
      </button>
    </div>
  )
}

import { novaAtividade } from '../../lib/registro.js'

export default function AtividadesRegistro({ atividades, atualizar }) {
  function atualizarAtividade(id, campo, valor) {
    atualizar((atual) => ({
      ...atual,
      atividades: atual.atividades.map((a) => (a.id === id ? { ...a, [campo]: valor } : a)),
    }))
  }

  function removerAtividade(id) {
    atualizar((atual) => ({ ...atual, atividades: atual.atividades.filter((a) => a.id !== id) }))
  }

  function adicionarAtividade() {
    atualizar((atual) => ({ ...atual, atividades: [...atual.atividades, novaAtividade()] }))
  }

  return (
    <div className="space-y-2">
      {atividades.length === 0 && (
        <p className="text-sm text-slate-400">Nenhuma atividade registrada ainda.</p>
      )}

      {atividades.map((atividade) => (
        <div key={atividade.id} className="flex gap-2 items-start rounded-lg border border-slate-200 bg-white p-2">
          <input
            type="text"
            value={atividade.horario}
            onChange={(e) => atualizarAtividade(atividade.id, 'horario', e.target.value)}
            placeholder="15h00"
            className="w-16 shrink-0 rounded-md border border-slate-200 px-2 py-1.5 text-sm"
          />
          <input
            type="text"
            value={atividade.descricao}
            onChange={(e) => atualizarAtividade(atividade.id, 'descricao', e.target.value)}
            placeholder="Ex: Treino B — costas e bíceps, 8 exercícios"
            className="flex-1 min-w-0 rounded-md border border-slate-200 px-2 py-1.5 text-sm"
          />
          <button
            type="button"
            onClick={() => removerAtividade(atividade.id)}
            className="text-slate-400 text-sm px-1 py-1.5"
            aria-label="Remover atividade"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={adicionarAtividade}
        className="w-full rounded-lg border border-dashed border-slate-300 text-slate-500 text-sm py-2"
      >
        + Adicionar atividade
      </button>
    </div>
  )
}

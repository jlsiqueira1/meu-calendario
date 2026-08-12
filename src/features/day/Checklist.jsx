import { useEffect, useState } from 'react'
import { getChecklist, setChecklistItem } from '../../lib/storage/checklistRepository.js'

export default function Checklist({ dataISO, itens }) {
  const [marcados, setMarcados] = useState(null)

  useEffect(() => {
    setMarcados(null)
    getChecklist(dataISO).then(setMarcados)
  }, [dataISO])

  async function alternar(chave) {
    const valor = !marcados?.[chave]
    setMarcados((atual) => ({ ...atual, [chave]: valor }))
    await setChecklistItem(dataISO, chave, valor)
  }

  if (marcados === null) {
    return <p className="text-sm text-slate-400">Carregando checklist…</p>
  }

  return (
    <ul className="space-y-2">
      {itens.map((item) => {
        const marcado = !!marcados[item.chave]
        return (
          <li key={item.chave}>
            <button
              onClick={() => alternar(item.chave)}
              className={`w-full flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                marcado
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <span
                className={`w-5 h-5 shrink-0 rounded-full border flex items-center justify-center text-xs ${
                  marcado ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
                }`}
              >
                {marcado ? '✓' : ''}
              </span>
              {item.label}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

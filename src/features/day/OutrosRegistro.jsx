function paraNumeroOuNulo(valor) {
  if (valor === '') return null
  const numero = Number(valor)
  return Number.isNaN(numero) ? null : numero
}

export default function OutrosRegistro({ registro, atualizar }) {
  function atualizarCampo(campo, valor) {
    atualizar((atual) => ({ ...atual, [campo]: valor }))
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-3">
      <div className="flex gap-2">
        <label className="flex-1 text-xs text-slate-400">
          Água (litros)
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            value={registro.agua ?? ''}
            onChange={(e) => atualizarCampo('agua', paraNumeroOuNulo(e.target.value))}
            className="mt-0.5 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-700"
          />
        </label>
        <label className="flex-1 text-xs text-slate-400">
          Peso do dia (kg)
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            value={registro.peso ?? ''}
            onChange={(e) => atualizarCampo('peso', paraNumeroOuNulo(e.target.value))}
            className="mt-0.5 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-700"
          />
        </label>
      </div>

      <label className="block text-xs text-slate-400">
        Nota do dia
        <textarea
          value={registro.nota}
          onChange={(e) => atualizarCampo('nota', e.target.value)}
          placeholder="Como você se sentiu, alguma dor, observação..."
          rows={3}
          className="mt-0.5 w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm resize-none"
        />
      </label>
    </div>
  )
}

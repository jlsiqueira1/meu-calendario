export default function MealPlan({ refeicoes, metas, ehDiaDeTreino }) {
  const metaKcal = ehDiaDeTreino ? metas.kcalDiaTreino : metas.kcal

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 mb-3 text-center">
        <div className="rounded-lg bg-white border border-slate-200 py-2">
          <p className="text-sm font-bold text-slate-800">{metaKcal}</p>
          <p className="text-[11px] text-slate-400">kcal{ehDiaDeTreino ? ' (treino)' : ''}</p>
        </div>
        <div className="rounded-lg bg-white border border-slate-200 py-2">
          <p className="text-sm font-bold text-slate-800">{metas.proteinaMinG}–{metas.proteinaMaxG}g</p>
          <p className="text-[11px] text-slate-400">proteína</p>
        </div>
        <div className="rounded-lg bg-white border border-slate-200 py-2">
          <p className="text-sm font-bold text-slate-800">{metas.aguaLitros}L</p>
          <p className="text-[11px] text-slate-400">água</p>
        </div>
      </div>

      <ul className="space-y-2">
        {refeicoes.map((refeicao) => (
          <li key={refeicao.nome} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <p className="text-sm font-medium text-slate-700">{refeicao.nome}</p>
            <p className="text-xs text-slate-400">{refeicao.descricao}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

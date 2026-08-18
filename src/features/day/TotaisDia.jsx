export default function TotaisDia({ kcalTotal, proteinaTotal, metaKcal, metaProteina }) {
  if (kcalTotal === null && proteinaTotal === null) {
    return (
      <div className="rounded-lg bg-white border border-slate-200 px-4 py-3 text-sm text-slate-400 text-center">
        Sem valores registrados ainda
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-white border border-slate-200 px-4 py-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
      <span className="font-semibold text-slate-800">
        {kcalTotal === null ? '—' : kcalTotal.toLocaleString('pt-BR')} / {metaKcal.toLocaleString('pt-BR')} kcal
      </span>
      <span className="font-semibold text-slate-800">
        {proteinaTotal === null ? '—' : proteinaTotal.toLocaleString('pt-BR')} / {metaProteina}g proteína
      </span>
    </div>
  )
}

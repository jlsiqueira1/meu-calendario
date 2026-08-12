import { Link, useParams } from 'react-router-dom'

export default function DayPage() {
  const { data } = useParams()

  return (
    <div className="min-h-screen bg-slate-50 p-4 max-w-md mx-auto">
      <Link to="/" className="text-sm text-slate-500">‹ Voltar ao calendário</Link>
      <h1 className="text-lg font-bold text-slate-800 mt-2">{data}</h1>
      <p className="text-sm text-slate-400 mt-2">Detalhe do dia chega na próxima etapa.</p>
    </div>
  )
}

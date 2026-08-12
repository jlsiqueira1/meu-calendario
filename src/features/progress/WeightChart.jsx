const LARGURA = 320
const ALTURA = 140
const PADDING = { topo: 12, base: 24, esquerda: 34, direita: 12 }

const COR_LINHA = '#2a78d6'
const COR_GRADE = '#e1e0d9'
const COR_TEXTO_MUTED = '#898781'
const COR_TEXTO_SECUNDARIO = '#52514e'

function formatarDataCurta(dataISO) {
  const [, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}`
}

export default function WeightChart({ entradas }) {
  if (entradas.length < 2) {
    return (
      <p className="text-sm text-slate-400 py-6 text-center">
        Registre pelo menos 2 pesagens para ver o gráfico de evolução.
      </p>
    )
  }

  const pesos = entradas.map((e) => e.kg)
  const pesoMin = Math.min(...pesos) - 0.5
  const pesoMax = Math.max(...pesos) + 0.5

  const dataMin = new Date(entradas[0].date).getTime()
  const dataMax = new Date(entradas[entradas.length - 1].date).getTime()
  const intervaloDatas = dataMax - dataMin || 1

  const larguraUtil = LARGURA - PADDING.esquerda - PADDING.direita
  const alturaUtil = ALTURA - PADDING.topo - PADDING.base

  function x(dataISO) {
    const t = new Date(dataISO).getTime()
    return PADDING.esquerda + ((t - dataMin) / intervaloDatas) * larguraUtil
  }

  function y(kg) {
    return PADDING.topo + (1 - (kg - pesoMin) / (pesoMax - pesoMin)) * alturaUtil
  }

  const pontos = entradas.map((e) => ({ ...e, cx: x(e.date), cy: y(e.kg) }))
  const linha = pontos.map((p) => `${p.cx},${p.cy}`).join(' ')
  const ultimo = pontos[pontos.length - 1]

  return (
    <svg viewBox={`0 0 ${LARGURA} ${ALTURA}`} className="w-full" role="img" aria-label="Gráfico de evolução do peso">
      {/* linhas de grade (peso mínimo e máximo) */}
      {[pesoMin + 0.5, pesoMax - 0.5].map((valor) => (
        <g key={valor}>
          <line
            x1={PADDING.esquerda}
            x2={LARGURA - PADDING.direita}
            y1={y(valor)}
            y2={y(valor)}
            stroke={COR_GRADE}
            strokeWidth="1"
          />
          <text x={0} y={y(valor) + 3} fontSize="9" fill={COR_TEXTO_MUTED}>
            {valor.toFixed(1)}
          </text>
        </g>
      ))}

      {/* linha do peso */}
      <polyline points={linha} fill="none" stroke={COR_LINHA} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      {/* pontos de cada pesagem, com tooltip nativo ao passar o mouse/tocar */}
      {pontos.map((p) => (
        <circle key={p.date} cx={p.cx} cy={p.cy} r="4" fill={COR_LINHA} stroke="#fcfcfb" strokeWidth="2">
          <title>{formatarDataCurta(p.date)}: {p.kg}kg</title>
        </circle>
      ))}

      {/* rótulo do último valor */}
      <text x={ultimo.cx} y={ultimo.cy - 10} fontSize="10" fill={COR_TEXTO_SECUNDARIO} textAnchor="end">
        {ultimo.kg}kg
      </text>

      {/* datas inicial e final */}
      <text x={PADDING.esquerda} y={ALTURA - 6} fontSize="9" fill={COR_TEXTO_MUTED}>
        {formatarDataCurta(entradas[0].date)}
      </text>
      <text x={LARGURA - PADDING.direita} y={ALTURA - 6} fontSize="9" fill={COR_TEXTO_MUTED} textAnchor="end">
        {formatarDataCurta(entradas[entradas.length - 1].date)}
      </text>
    </svg>
  )
}

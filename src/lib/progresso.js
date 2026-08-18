import { getDiaInfo } from './rotina.js'
import { paraISODate } from './date.js'
import { somarCampoRefeicoes } from './registro.js'

// Calcula estatísticas de um período (semana ou mês) a partir dos
// registros diários: quantos dias têm registro, quantos treinos foram
// registrados (nos dias em que a rotina prevê treino) e a média de
// kcal/proteína nos dias em que esses valores foram preenchidos.
export function calcularResumoRegistros(dataInicio, dataFim, registrosPorData, overrides) {
  let diasNoPeriodo = 0
  let diasComRegistro = 0
  let treinosEsperados = 0
  let treinosRegistrados = 0
  const kcalDiarios = []
  const proteinaDiarios = []

  let cursor = new Date(dataInicio.getFullYear(), dataInicio.getMonth(), dataInicio.getDate())
  const fim = new Date(dataFim.getFullYear(), dataFim.getMonth(), dataFim.getDate())

  while (cursor <= fim) {
    const info = getDiaInfo(cursor, overrides)
    const registro = registrosPorData[paraISODate(cursor)]

    diasNoPeriodo += 1
    if (registro) diasComRegistro += 1

    if (!info.descanso) {
      treinosEsperados += 1
      if (registro?.atividades?.length > 0) treinosRegistrados += 1
    }

    if (registro) {
      const kcal = somarCampoRefeicoes(registro.refeicoes, 'kcal')
      const proteina = somarCampoRefeicoes(registro.refeicoes, 'proteina')
      if (kcal !== null) kcalDiarios.push(kcal)
      if (proteina !== null) proteinaDiarios.push(proteina)
    }

    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1)
  }

  const media = (lista) => (lista.length === 0 ? null : Math.round(lista.reduce((a, b) => a + b, 0) / lista.length))

  return {
    diasNoPeriodo,
    diasComRegistro,
    treinosEsperados,
    treinosRegistrados,
    mediaKcal: media(kcalDiarios),
    mediaProteina: media(proteinaDiarios),
  }
}

// Junta as pesagens manuais (tela de progresso) com o peso preenchido
// no registro diário. Quando os dois existem para a mesma data, o
// registro do dia prevalece (é a fonte mais recente/detalhada).
export function mergeEntradasPeso(entradasManuais, registrosPorData) {
  const porData = new Map(entradasManuais.map((entrada) => [entrada.date, entrada.kg]))

  for (const [data, registro] of Object.entries(registrosPorData)) {
    if (registro.peso != null) porData.set(data, registro.peso)
  }

  return [...porData.entries()]
    .map(([date, kg]) => ({ date, kg }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

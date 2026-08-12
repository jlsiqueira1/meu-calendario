import { getDiaInfo } from './rotina.js'
import { paraISODate } from './date.js'

const CHAVES_DIA_DESCANSO = ['proteina', 'calorias', 'agua', 'ceia']
const CHAVES_DIA_NORMAL = ['treino', ...CHAVES_DIA_DESCANSO]

// Calcula quantos itens do checklist eram esperados vs. quantos foram
// marcados num período (ex: semana ou mês atual), além de um contador
// específico de treinos (para o "4/5 treinos" do resumo).
export function calcularResumo(dataInicio, dataFim, checklists, overrides) {
  let esperado = 0
  let feito = 0
  let treinosEsperados = 0
  let treinosFeitos = 0

  let cursor = new Date(dataInicio.getFullYear(), dataInicio.getMonth(), dataInicio.getDate())
  const fim = new Date(dataFim.getFullYear(), dataFim.getMonth(), dataFim.getDate())

  while (cursor <= fim) {
    const info = getDiaInfo(cursor, overrides)
    const doDia = checklists[paraISODate(cursor)] ?? {}
    const chaves = info.descanso ? CHAVES_DIA_DESCANSO : CHAVES_DIA_NORMAL

    esperado += chaves.length
    feito += chaves.filter((chave) => doDia[chave]).length

    if (!info.descanso) {
      treinosEsperados += 1
      if (doDia.treino) treinosFeitos += 1
    }

    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1)
  }

  return {
    esperado,
    feito,
    porcentagem: esperado === 0 ? 0 : Math.round((feito / esperado) * 100),
    treinosEsperados,
    treinosFeitos,
  }
}

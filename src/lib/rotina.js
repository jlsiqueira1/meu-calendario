import { rotinaPadrao } from '../config/rotina.js'

// Combina o padrão com os ajustes feitos na tela de configurações.
// Cada seção (aulas, trabalho, academia, boxe) é mesclada separadamente,
// então o usuário pode sobrescrever só o horário sem perder o resto.
export function mergeRotina(overrides = {}) {
  return {
    ...rotinaPadrao,
    aulas: { ...rotinaPadrao.aulas, ...overrides.aulas },
    trabalho: { ...rotinaPadrao.trabalho, ...overrides.trabalho },
    academia: {
      ...rotinaPadrao.academia,
      ...overrides.academia,
      treinos: { ...rotinaPadrao.academia.treinos, ...overrides.academia?.treinos },
    },
    boxe: { ...rotinaPadrao.boxe, ...overrides.boxe },
  }
}

// Descreve tudo que acontece em uma data específica: eventos com
// horário (trabalho, aula, academia, boxe) e se é dia de descanso.
export function getDiaInfo(date, overrides = {}) {
  const rotina = mergeRotina(overrides)
  const diaSemana = date.getDay()
  const eventos = []

  if (rotina.trabalho.diasSemana.includes(diaSemana)) {
    eventos.push({
      tipo: 'trabalho',
      label: rotina.trabalho.label,
      inicio: rotina.trabalho.inicio,
      fim: rotina.trabalho.fim,
    })
  }

  if (rotina.aulas.diasSemana.includes(diaSemana)) {
    eventos.push({
      tipo: 'aula',
      label: rotina.aulas.label,
      inicio: rotina.aulas.inicio,
      fim: rotina.aulas.fim,
    })
  }

  const treinoDoDia = rotina.academia.treinos[diaSemana]
  if (treinoDoDia) {
    eventos.push({
      tipo: 'academia',
      label: treinoDoDia,
      inicio: rotina.academia.inicio,
      fim: rotina.academia.fim,
    })
  }

  if (rotina.boxe.diasSemana.includes(diaSemana)) {
    eventos.push({
      tipo: 'boxe',
      label: rotina.boxe.label,
    })
  }

  if (diaSemana === 6) {
    eventos.push({ tipo: 'livre', label: rotina.sabado.label })
  }

  eventos.sort((a, b) => (a.inicio ?? '99:99').localeCompare(b.inicio ?? '99:99'))

  return {
    diaSemana,
    descanso: diaSemana === 0,
    treino: treinoDoDia ?? null,
    eventos,
  }
}

export const DIAS_SEMANA_ABREV = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']

export const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

// Formata como 'AAAA-MM-DD' usando os componentes locais da data
// (evita o bug comum de usar toISOString, que converte para UTC e
// pode "voltar" um dia dependendo do fuso horário).
export function paraISODate(date) {
  const ano = date.getFullYear()
  const mes = String(date.getMonth() + 1).padStart(2, '0')
  const dia = String(date.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export function deISODate(isoDate) {
  const [ano, mes, dia] = isoDate.split('-').map(Number)
  return new Date(ano, mes - 1, dia)
}

export function mesmodia(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function ehHoje(date) {
  return mesmodia(date, new Date())
}

export function comMeses(date, quantidade) {
  return new Date(date.getFullYear(), date.getMonth() + quantidade, 1)
}

// Retorna uma matriz de semanas (cada uma com 7 datas) cobrindo o mês
// inteiro, incluindo dias do mês anterior/seguinte para completar as
// semanas. A semana começa no domingo.
export function matrizDoMes(ano, mes) {
  const primeiroDia = new Date(ano, mes, 1)
  const inicioGrade = new Date(ano, mes, 1 - primeiroDia.getDay())

  const semanas = []
  let cursor = inicioGrade
  for (let semana = 0; semana < 6; semana++) {
    const dias = []
    for (let dia = 0; dia < 7; dia++) {
      dias.push(cursor)
      cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1)
    }
    semanas.push(dias)
  }
  return semanas
}

export function inicioDaSemana(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay())
}

import { getItem, setItem } from './localStorageClient.js'

const CHAVE = 'minha-rotina:peso'

export async function listWeightEntries() {
  const lista = getItem(CHAVE, [])
  return [...lista].sort((a, b) => a.date.localeCompare(b.date))
}

// Se já existir um registro na mesma data, substitui em vez de duplicar.
export async function addWeightEntry(dataISO, kg) {
  const lista = getItem(CHAVE, [])
  const semDuplicata = lista.filter((entrada) => entrada.date !== dataISO)
  const atualizada = [...semDuplicata, { date: dataISO, kg }].sort((a, b) => a.date.localeCompare(b.date))
  setItem(CHAVE, atualizada)
  return atualizada
}

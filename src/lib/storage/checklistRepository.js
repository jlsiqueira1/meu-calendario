import { getItem, setItem } from './localStorageClient.js'

const CHAVE = 'minha-rotina:checklist'

// Formato salvo: { "2026-08-12": { treino: true, proteina: true, ... } }
export async function getChecklist(dataISO) {
  const todos = getItem(CHAVE, {})
  return todos[dataISO] ?? {}
}

export async function setChecklistItem(dataISO, item, valor) {
  const todos = getItem(CHAVE, {})
  const doDia = { ...(todos[dataISO] ?? {}), [item]: valor }
  setItem(CHAVE, { ...todos, [dataISO]: doDia })
  return doDia
}

export async function getTodosOsChecklists() {
  return getItem(CHAVE, {})
}

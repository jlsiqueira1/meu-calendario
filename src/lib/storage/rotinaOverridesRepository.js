import { getItem, setItem } from './localStorageClient.js'

const CHAVE = 'minha-rotina:rotina-overrides'

// Os overrides ficam guardados no mesmo formato do rotinaPadrao (veja
// src/config/rotina.js), só que parciais: só entra aqui o que o
// usuário mudou na tela de configurações.
export async function getOverrides() {
  return getItem(CHAVE, {})
}

export async function saveOverrides(overrides) {
  setItem(CHAVE, overrides)
  return overrides
}

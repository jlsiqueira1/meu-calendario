import { getAllWithPrefix, getItem, setItem } from './localStorageClient.js'
import { criarRegistroVazio } from '../registro.js'

const PREFIXO = 'minha-rotina:registro:'

export async function getRegistro(dataISO) {
  return getItem(PREFIXO + dataISO, null) ?? criarRegistroVazio()
}

export async function salvarRegistro(dataISO, registro) {
  setItem(PREFIXO + dataISO, registro)
  return registro
}

// Todos os registros já salvos, indexados por data ('AAAA-MM-DD').
// Dias em que o usuário nunca digitou nada não aparecem aqui — só
// gravamos quando há algo pra salvar (ver useRegistroDia).
export async function listarRegistros() {
  return getAllWithPrefix(PREFIXO)
}

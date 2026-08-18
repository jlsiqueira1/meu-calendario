// Wrapper genérico em cima do localStorage. Todo o resto do app fala
// apenas com os "repositories" (registroRepository, weightRepository,
// rotinaOverridesRepository) — se um dia isso virar uma API remota,
// só o conteúdo dessas funções muda, nada que as chama precisa mudar.

export function getItem(chave, valorPadrao) {
  const bruto = localStorage.getItem(chave)
  if (bruto === null) return valorPadrao
  try {
    return JSON.parse(bruto)
  } catch {
    return valorPadrao
  }
}

export function setItem(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor))
}

// Lê todas as chaves que começam com um prefixo (ex: todos os registros
// diários, um por data) e devolve um objeto { restoDaChave: valor }.
export function getAllWithPrefix(prefixo) {
  const resultado = {}
  for (let i = 0; i < localStorage.length; i++) {
    const chave = localStorage.key(i)
    if (chave && chave.startsWith(prefixo)) {
      resultado[chave.slice(prefixo.length)] = getItem(chave, null)
    }
  }
  return resultado
}

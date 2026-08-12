// Wrapper genérico em cima do localStorage. Todo o resto do app fala
// apenas com os "repositories" (checklistRepository, weightRepository,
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

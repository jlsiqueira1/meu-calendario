import { rotinaPadrao } from '../config/rotina.js'

function gerarId() {
  return Math.random().toString(36).slice(2, 10)
}

// Registro em branco para uma data: uma linha por refeição do molde
// (o usuário preenche o que quiser) mais os campos livres do dia.
export function criarRegistroVazio() {
  return {
    refeicoes: rotinaPadrao.dieta.refeicoes.map((refeicao) => ({
      id: gerarId(),
      nome: refeicao.nome,
      descricao: '',
      kcal: null,
      proteina: null,
      extra: false,
    })),
    atividades: [],
    agua: null,
    peso: null,
    nota: '',
  }
}

export function novaRefeicaoExtra() {
  return { id: gerarId(), nome: 'Refeição extra', descricao: '', kcal: null, proteina: null, extra: true }
}

export function novaAtividade() {
  return { id: gerarId(), horario: '', descricao: '' }
}

// Soma um campo numérico das refeições, ignorando as que não foram
// preenchidas. Devolve null (em vez de 0) quando nada foi preenchido,
// pra não mostrar um total inventado.
export function somarCampoRefeicoes(refeicoes, campo) {
  const valores = refeicoes.map((r) => r[campo]).filter((v) => typeof v === 'number' && !Number.isNaN(v))
  if (valores.length === 0) return null
  return valores.reduce((total, v) => total + v, 0)
}

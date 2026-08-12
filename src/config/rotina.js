// Valores padrão da rotina semanal fixa.
// diaSemana segue a convenção de Date.getDay(): 0=domingo ... 6=sábado.
export const rotinaPadrao = {
  aulas: {
    diasSemana: [1, 2, 3, 4, 5],
    inicio: '17:00',
    fim: '20:30',
    label: 'Faculdade',
  },
  trabalho: {
    diasSemana: [1, 2, 3, 4],
    inicio: '08:30',
    fim: '14:30',
    label: 'Trabalho',
  },
  academia: {
    inicio: '15:00',
    fim: '15:50',
    treinos: {
      1: 'Treino A — Peito, Ombro, Tríceps',
      3: 'Treino B — Costas, Bíceps',
      5: 'Treino C — Pernas + Core',
    },
  },
  boxe: {
    diasSemana: [2, 4],
    label: 'Boxe',
  },
  sabado: {
    label: 'Atividade livre',
  },
  domingo: {
    descanso: true,
  },
  dieta: {
    refeicoes: [
      { nome: 'Café da manhã', descricao: '3 ovos + pão francês + fruta' },
      { nome: 'Lanche da manhã', descricao: 'Iogurte + fruta + aveia' },
      { nome: 'Almoço', descricao: 'Arroz + feijão + 180g frango + batata-doce' },
      { nome: 'Lanche da tarde', descricao: 'Panqueca (banana, ovo, aveia, whey)' },
      { nome: 'Jantar', descricao: 'Arroz + feijão + 150g carne' },
      { nome: 'Ceia', descricao: 'Vitamina (leite + whey + banana congelada)' },
    ],
    metas: {
      kcal: 2400,
      kcalDiaTreino: 2500,
      proteinaMinG: 150,
      proteinaMaxG: 160,
      aguaLitros: 2.75,
    },
  },
}

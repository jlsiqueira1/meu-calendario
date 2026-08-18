# Minha Rotina

Painel pessoal para organizar e acompanhar minha rotina diária num só lugar:
faculdade, trabalho, treinos de musculação, boxe e dieta.

## O que ele faz

- 📅 **Calendário mensal** com a rotina recorrente da semana — aulas, trabalho,
  academia (divisão ABC) e boxe
- 📝 **Registro diário**: o que comeu em cada refeição (com kcal/proteína opcionais),
  atividades do dia (treino, caminhada etc.), água, peso e uma nota livre — tudo
  salvo automaticamente por data
- 📊 **Resumo de progresso** semanal e mensal, com registro de peso e gráfico
  de evolução
- ⚙️ **Rotina editável** sem mexer no código principal

## Por quê

Sigo um plano de emagrecimento com treino e dieta estruturados, e queria uma
forma rápida de ver o que tenho no dia e marcar o que cumpri — direto do
celular, sem depender de app de terceiros.

## Stack

React + Vite · Tailwind CSS · localStorage · GitHub Pages (deploy automático via Actions)

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão 20 ou mais recente).

```bash
npm install    # instala as dependências (só precisa rodar uma vez, ou quando elas mudarem)
npm run dev    # sobe o servidor de desenvolvimento
```

O terminal vai mostrar um endereço tipo `http://localhost:5173/` — abra no navegador.
Qualquer alteração no código atualiza a página automaticamente.

Para gerar a versão de produção (a mesma que vai pro GitHub Pages) e testá-la localmente:

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve a pasta dist/ localmente, pra conferir
```

## Como editar minha rotina

Tem duas formas:

1. **Pela tela do próprio site** (mais fácil, não mexe em código): abra o app, clique no
   ícone de engrenagem (⚙) no topo do calendário e ajuste horários de faculdade,
   trabalho, academia e os nomes dos treinos A/B/C. É salvo automaticamente no seu
   navegador.
2. **Editando o arquivo de configuração**, para mudar coisas que a tela ainda não cobre
   (quais dias da semana cada compromisso acontece, o molde de refeições, as metas de
   kcal/proteína/água): abra [src/config/rotina.js](src/config/rotina.js) e altere os
   valores. Os comentários no início do arquivo explicam a convenção dos dias da semana
   (0 = domingo … 6 = sábado).

Os dados do dia a dia (registros diários e pesagens) ficam guardados só no seu
navegador (`localStorage`), então são por dispositivo — não sincronizam entre celular e
computador automaticamente.

## Deploy

O deploy é automático: todo push na branch `main` roda o workflow em
[.github/workflows/deploy.yml](.github/workflows/deploy.yml), que builda o projeto e
publica no GitHub Pages.

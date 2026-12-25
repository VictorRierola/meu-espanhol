# Meu Espanhol

App para brasileiros aprenderem espanhol. Interface em português do Brasil; o conteúdo ensinado é espanhol.
Duas saídas: um arquivo HTML sem servidor (`dist/meu-espanhol.html`) e a versão web com contas (`dist-web/`).

## Comandos (no terminal, na pasta do projeto)
- `npm run build`: gera `dist/meu-espanhol.html`. `npm run dev` recompila ao salvar.
- `npm run validate`: confere todo o conteúdo e o motor de exercícios.
- `node tests/screens.mjs 375` (ou 768, 1280): abre todas as telas nessa largura, no Chrome instalado.
- `node tests/flows.mjs <inicio|nivelamento|sessoes|dados|prova|paginas|contraste>`: uso real. Rode os grupos em paralelo.

Depois de mudar algo: build, validate, telas nas três larguras e os fluxos afetados.

## Onde fica cada coisa
- `src/data/`: conteúdo puro (palavras, verbos, exercícios, leituras, conversas, unidades, temas). Texto novo entra aqui.
- `src/logic/`: regras sem interface. `engine.js` monta as sessões, `progress.js` guarda e migra o progresso, `tenses.js` e `conjugation*.js` conjugam.
- `src/ui/`: peças comuns; `player.jsx` é a sessão de exercícios. `src/pages/`: telas. `src/views/`: teoria, relógio e vídeos.
- `src/styles.css`: cores e componentes. `src/app.jsx`: rotas (`#/hoje`, `#/praticar/...`).
- `original/`: versão de partida, só para consulta.

## Regras
- A chave `progreso-frances-v4` do localStorage é a do app antigo e guarda o progresso das pessoas: não renomear. Formato novo passa por `migrate`.
- Nos dados, `fr` é o espanhol e `es` é o português (herança do app de francês).
- Em exercícios, conversas e lacunas, a primeira alternativa é a certa; a tela embaralha.
- Todo erro explica o porquê, em uma frase, em português.
- O arquivo único não carrega dependências da rede: só os vídeos e a voz do navegador podem precisar de internet. A versão web usa o Firebase para as contas.
- Evitar lookbehind em regex e outras coisas fora do Safari 15.

## Seção de exames (`src/exames/`)
Rotas em `#/exames/...`. Entradas: aba Exames no menu (`NAV` em `src/app.jsx`), destaque `<ExamsToday>` na tela Hoje e `<ExamsDoor>`, links no fim de Aprender, Praticar e Biblioteca.
- `data/`: conteúdo. `info.js` tem regras, datas e fontes oficiais, com a data da conferência em `CHECKED`; as datas são de 2027 e precisam ser revistas todo ano.
- `logic/tempos.js`: conjugador completo (não altera `src/logic/conjugation.js`). `logic/fonetica.js`: sílabas, acentos e pronúncia.
- `activity.jsx`: corrige todos os tipos de exercício (`mc`, `tf`, `match`, `cloze`, `fill`, `order`, `short`). A primeira opção é a certa.
- `styles.js`: CSS só desta seção, com prefixo `.ex-`.
- Progresso em `done` com prefixo `ex:`; rascunhos na chave `meu-espanhol-exames-rascunhos`.
- Exercícios são originais: nunca apresentar como oficiais nem copiar provas.

Testes: `node scripts/validate-exames.mjs`, `node tests/exames-telas.mjs <375|768|1280>`, `node tests/exames-fluxos.mjs <gabaritos|resto>`, `node tests/exames-contraste.mjs`. `node tests/exames-regressao.mjs <largura>` compara as telas antigas com `work/baseline`. No máximo 3 ao mesmo tempo: mais do que isso esgota a memória e dá falsos erros.

## Mi ruta de aprendizaje (`src/ruta/`)
Rotas `#/aprender/rota`, `/A1`…`/C2`, `/modulo/<id>`, `/modulo/<id>/avaliacao` e `/avaliacao/<nível>`. Entradas: painel em Hoje e aba em Aprender.
- `data/<nível>.js`: 93 módulos num formato de texto, explicado e lido por `leitor.js`. A primeira alternativa é a certa.
- `percurso.js`: ordem, estados, desbloqueio e recomendações. `paginas.jsx`: telas. `estilos.js`: CSS com prefixo `.rt-`.
- Progresso em `done`: `mt:` explicação, `m:` exercícios, `me:` melhor avaliação, `mf:` data da aprovação (revisão após 30 dias), `nv:` avaliação do nível. Não mudar os ids dos módulos: apagaria o progresso.
- A prova de nível usa `src/data/nivelamento.js` e `buildPlacement` em `engine.js`.
- Testes: `node tests/ruta.mjs <níveis|geral>` (grava `docs/recorrido/`), `node tests/nivelamento.mjs`; depois `npm run cobertura` refaz `docs/COBERTURA.md`.

## Versão web e contas (`src/cloud/`)
- `npm run build` gera o arquivo único, sem contas (`__CLOUD__` é `null`). `npm run build:web` gera `dist-web/` com contas; lê `FIREBASE_*` do `.env`.
- `account.js`: sessão e sincronização. `merge.js`: junta aparelhos (contadores = nuvem + local - base). `firebase.js`: único arquivo que importa o Firebase. `drafts.js`: rascunhos por conta.
- Cada conta tem a chave `progreso-frances-v4:<uid>`; sem conta vale a chave antiga. Quem estudou sem conta leva tudo ao entrar.
- `firestore.rules` exige dono e revisão + 1. Mudou o formato do documento? Mude as regras e rode `tests/contas.mjs regras`.
- Serviço externo novo precisa entrar na Content-Security-Policy de `vercel.json`.
- Etapa C2: `src/data/c2.js`, somada ao fim dos bancos.
- Testes de contas: ver README. Nunca pôr segredos no código nem em commits.
- Web pública: GitHub Pages, sem contas (`npm run build:pages` → `dist-pages/`, caminhos relativos). `npm run publicar` atualiza a ramificação `gh-pages`; push em `main` não publica. As provas aceitam `APP_URL=https://…`.

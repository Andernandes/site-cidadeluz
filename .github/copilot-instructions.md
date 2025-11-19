<!-- Copilot / AI agent instructions for the site-cidadeluz repo -->
# Quick Project Guidance

This file gives targeted, actionable guidance for AI coding agents working in this repository.

## Big picture
- This is a Create React App (CRA) site (see `package.json`) with a single-page React app mounted in `src/index.js` and routes defined in `src/App.js`.
- UI is componentized under `src/Componentes/` (component per folder) and full pages live in `src/Paginas/`.
- There is an additional parallel folder `igarassu-tur/` containing an alternate or legacy static app — be careful when changing shared assets.

## How to run & build (explicit)
- Development: `npm install` then `npm start` (CRA dev server at `http://localhost:3000`).
- Build production: `npm run build` (outputs the `build/` directory).
- Tests: `npm test` (standard CRA runner).
- Do NOT use `npm run eject` unless explicitly requested — it's one-way and changes project config.

## Key files to consult when making changes
- `package.json` — check dependencies/scripts before suggesting new dev tasks.
- `src/index.js` — app entry, imports global CSS (Bootstrap).
- `src/App.js` — client routes and top-level page wiring (example: `Route path='/' element={<Home/>}`).
- `public/index.html` — root HTML template (meta, title, mounting div).

## Component & styling conventions (discoverable patterns)
- Each component is a folder under `src/Componentes/` containing an `index.js` (default export) and a same-named `.scss` file. Example: `src/Componentes/Navbar/index.js` + `Navbar.scss`.
- Styling uses SCSS per-component + a global `App.scss`. Maintain the `.scss` filename and local import (`import './Navbar.scss'`) when adding components.
- Bootstrap is used alongside custom classes (see `import 'bootstrap/dist/css/bootstrap.min.css'` in `src/index.js`). Keep custom color classes (e.g., `.bg-ocean`) in the component SCSS files.

## Routing & links
- Routing uses `react-router-dom` (v6+): `BrowserRouter` + `Routes` + `Route`. Routes render components by passing `element={<Component/>}`.
- Internal navigation sometimes uses anchor links (`href="#agenda"`) and sometimes `Link` from `react-router-dom` (for route changes). Preserve intent when refactoring.

## Integrations & dependencies to watch for
- Mapping: `leaflet` + `react-leaflet` — components that render maps will expect the Leaflet CSS and correct container sizes.
- Animations: `framer-motion` may be used in components.
- Bootstrap + `react-bootstrap` are present — prefer keeping Bootstrap markup/classes in markup unless converting whole component to a new library.

## Common changes an agent might perform (examples)
- Add a new component: create `src/Componentes/MyComp/index.js` (default export) and `MyComp.scss`. Import in a page or `App.js` as needed.
- Add route: edit `src/App.js` and add `<Route path='/new' element={<NewPage/>} />` inside `Routes`.
- Update global deps: modify `package.json` and run `npm install` locally; avoid proposing major version bumps without tests.

## Important notes & gotchas
- There are two app trees: the main `src/` and `igarassu-tur/`. Confirm which one the user intends to modify before large changes.
- Assets may be referenced from `public/` or component `assets/` folders — preserve relative paths.
- No CI/test harness specialized setup detected; rely on CRA scripts for builds/tests.

## Where to look for more context
- Review `src/Componentes/*` for component patterns and examples (e.g., `Navbar`, `Rodape`, `PontosRecompensas`).
- Check `package.json` for exact versions of `react`, `react-router-dom`, `leaflet`, etc.

If anything here is unclear or you expect different workflows (CI, deployment targets, or which app tree to change), tell me which area to expand and I'll update this file.

---

## Versão em Português

Estas são instruções rápidas e acionáveis para agentes de IA trabalhando neste repositório.

**Visão geral**
- Este é um site criado com Create React App (CRA). A aplicação cliente é montada em `src/index.js` e as rotas estão em `src/App.js`.
- A interface é componentizada em `src/Componentes/` (um componente por pasta). Páginas completas ficam em `src/Paginas/`.
- Existe uma pasta paralela `igarassu-tur/` com uma versão estática/legada — tenha cuidado ao alterar ativos compartilhados.

**Como executar & build**
- Desenvolvimento: `npm install` e depois `npm start` (servidor CRA em `http://localhost:3000`).
- Build de produção: `npm run build` (gera a pasta `build/`).
- Testes: `npm test` (runner padrão do CRA).
- Não execute `npm run eject` salvo em caso de necessidade explícita — é uma operação irreversível.

**Arquivos-chave**
- `package.json` — ver dependências e scripts antes de propor mudanças.
- `src/index.js` — ponto de entrada; importa o CSS global (Bootstrap).
- `src/App.js` — define rotas e o roteamento principal.
- `public/index.html` — template HTML raiz.

**Convenções de componente & estilo**
- Cada componente em `src/Componentes/` tem `index.js` (exportação padrão) e um arquivo `.scss` com o mesmo nome.
- Estilos usam SCSS por componente além de `App.scss` global. Preserve o padrão de importar o `.scss` localmente (`import './Navbar.scss'`).
- Bootstrap é usado com classes customizadas (veja `import 'bootstrap/dist/css/bootstrap.min.css'` em `src/index.js`). Classes de cor como `.bg-ocean` aparecem nos SCSS dos componentes.

**Roteamento & links**
- Usa `react-router-dom` (v6+): `BrowserRouter`, `Routes` e `Route`. As rotas usam `element={<Componente/>}`.
- Navegação interna às vezes usa anchors (`href="#agenda"`) e às vezes `Link` de `react-router-dom` — preserve o comportamento original ao refatorar.

**Integrações & dependências a observar**
- Mapas: `leaflet` + `react-leaflet` — componentes de mapa esperam o CSS do Leaflet e containers com tamanho definido.
- Animações: `framer-motion` pode estar em uso em alguns componentes.
- `react-bootstrap` está presente — prefira manter marcação e classes Bootstrap quando possível.

**Mudanças comuns que um agente pode fazer**
- Adicionar componente: criar `src/Componentes/Novo/index.js` e `Novo.scss`, depois importar onde necessário.
- Adicionar rota: editar `src/App.js` e adicionar `<Route path='/novo' element={<Novo/>} />` em `Routes`.
- Atualizar dependências: alterar `package.json` e rodar `npm install` localmente; evite propor atualizações de versão maiores sem testes.

**Observações importantes**
- Confirme qual árvore de app (principal `src/` ou `igarassu-tur/`) o usuário deseja alterar antes de mudanças grandes.
- Ativos podem estar em `public/` ou pastas `assets/` dos componentes — preserve caminhos relativos.
- Não há configuração CI/testes personalizada detectada — use os scripts CRA para build/testes.

Se quiser que eu refine ou adicione exemplos específicos (por exemplo, componentes de mapa, classes utilitárias, ou fluxo de deploy), diga quais áreas priorizar.


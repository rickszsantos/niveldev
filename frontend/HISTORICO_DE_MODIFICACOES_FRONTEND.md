# Histórico de modificações do frontend — NívelDev

Decisões aprovadas: **D1** neutros frios · **D2** `MODO_DEMO` (Etapa 3) · **D4** gaveta no mobile (**adiada**: foco mobile fora do escopo por ora, FE-01 e FE-12 pendentes).

## Etapa 1 — Fundação (concluída)

| Item | Status | O que foi feito |
|---|---|---|
| FE-10 Tokens | **Parcial** | Criado `css/tokens.css` (cor claro/escuro, tipografia, espaçamento, raios, sombras, layout). Removidos os blocos `:root` de `style.css`, `app-base.css`, `carregando.css`; `cadastro.css` passou a usar aliases `--cd-*` → tokens. Hex fora do `tokens.css`: 128 → 80 distintos (253 → 155 ocorrências). **Falta** trocar os ~80 hex restantes por variáveis (Etapas 4 e 6). |
| D1 Neutros frios | Concluído | `--paper #f5f7fb`, `--line`, `--surface`, `--hover`, `--sidebar-bg` e o fundo do `fundo-ondas.svg` migrados para a família fria. |
| FE-11 CSS morto | Concluído | Removido `css/auth.css` (nenhuma página o carregava) e seletores sem uso em `cadastro.css`, `login.css`, `resolver.css`, `style.css`. Mantidos os dinâmicos (`.is-error/.is-success/.is-info` dos alertas, `.t-*`, `.toast--*`, `.tag-*`). −552 linhas de CSS. |
| FE-09 Fontes | **Parcial** | Bloco único de fontes em todas as páginas: pesos 400/500/600/700 do IBM Plex Sans (700 era usado sem ser carregado → negrito sintetizado), `preconnect` de `gstatic` com `crossorigin`, Mono só no resolver, `carregando.html` passou a carregar as fontes. **Não feito:** auto-hospedagem (ambiente sem acesso ao Google Fonts para baixar os arquivos). |
| FE-26 JS | **Parcial** | Criado `js/util.js` (`esc`, `normalizar`, `iniciais`, `EMAIL_REGEX`, `lerLS/salvarLS`, `lerJson/gravarJson`); removidas as cópias em 7 arquivos. `categoria.js` agora também escapa `'`. **Falta:** `innerHTML` sem escape em `script.js`, `exercicios.js`, `home.js` (Etapa 3, junto com os dados de exemplo). |
| FE-25 Movimento/foco | Concluído | `scroll-behavior:smooth` só com `prefers-reduced-motion: no-preference`; anel de foco global com especificidade zero. |
| Bônus | — | Raios migrados para a escala nova (sm 6 · md 8 · lg 12). Definido `--brand-soft` (o `code` do resolver usava uma variável inexistente). |

### Verificação (Chromium + API simulada)
- 14 combinações página×tema capturadas antes/depois: dimensões idênticas, sem erros de console.
- Smoke test funcional (login, alerta, cadastro, busca, resolver, home, cursos, landing): 10/10 iguais ao original.
- Variáveis CSS usadas sem definição: nenhuma (as 3 restantes são definidas via JS).

### Não testado
Firefox/Safari; backend real; renderização real das fontes (bloqueadas no ambiente de teste); leitor de tela.

## Pedido do cliente — tela de Cursos (concluído)
- **Ícones decorativos removidos:** estrela/chama/camadas/troféu dos títulos das seções, estrela de nota e ícone de pessoas dos cards (a nota agora é texto: "Nota 4,9 (12k avaliações)"). Os desenhos de tecnologia das capas e a ilustração do banner foram mantidos (não são emojis).
- **Setas nas extremidades de cada grade:** botões circulares sobrepostos às bordas esquerda/direita, centralizados na altura dos cards; a seta some quando não há mais cursos naquela direção. Em ≤ 600 px continuam ocultas (rolagem por toque).
- **Chamada final "Torne-se um instrutor":** faixa no fim da página com botão. **Pendência:** não existe fluxo de instrutor; por ora o botão mostra o aviso "O cadastro de instrutores chega em breve." (mesmo padrão de "Acessar curso"). Falta definir o destino real (página, formulário ou e-mail).

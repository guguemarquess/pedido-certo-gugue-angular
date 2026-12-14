# Pedido Certo em Angular

Painel de gestão de pedidos feito em Angular 22, como projeto final da disciplina de Angular. É a evolução do meu projeto de TypeScript, o [Pedido Certo](https://github.com/guguemarquess/pedido-certo-typescript): as regras de negócio (status, frete, cupom, total) vieram de lá, e aqui ganharam telas, API, rotas e testes.

## O que o sistema faz

| Tela | Endereço | O que faz |
|---|---|---|
| Entrar | `/login` | Entrada simulada: basta informar um nome |
| Pedidos | `/pedidos` | Lista com filtro por status e busca por cliente ou produto |
| Novo pedido | `/pedidos/novo` | Formulário com validações e prévia do total |
| Detalhe | `/pedidos/:id` | Itens, totais e os botões pagar, enviar, entregar e cancelar |
| Painel | `/painel` | Quantos pedidos há em cada status e o faturamento |

As telas de pedidos e o painel só abrem depois do login.

## Como rodar

Precisa do Node.js 22.22 (ou 24.15, ou mais novo), a versão mínima do Angular 22.

```bash
npm install
npm run dev
```

O `npm run dev` sobe duas coisas ao mesmo tempo:
- a API simulada (json-server) em `http://localhost:3000`;
- o Angular em `http://localhost:4200`.

Abra `http://localhost:4200` no navegador. O Angular encaminha tudo que começa com `/api` para a porta 3000 (arquivo `proxy.conf.json`).

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm test` | Roda os 36 testes (Vitest) |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run api` | Sobe só a API |
| `git checkout db.json` | Volta os pedidos ao estado inicial, depois de testar |

O `db.json` tem, de propósito, um pedido com dados quebrados (o de número 8). Ele não aparece na tela: a validação o recusa e explica o motivo no console do navegador.

## Estrutura

As pastas são organizadas por assunto (domínio), e não por tipo de arquivo:

```
src/app/
├── core/      o que existe uma vez só no app: PedidosService, Sessao, Logger,
│              configuração, idioma, guard e a tela de login
├── pedidos/   a funcionalidade de pedidos: lista, card, formulário, detalhe,
│              validadores e as rotas filhas (carregadas sob demanda)
├── painel/    o painel de resumo (carregado sob demanda)
├── shared/    peças reaproveitáveis: pipe de status, diretiva de cor e UiModule
└── models/    tipos e regras de negócio em TypeScript puro, sem Angular
```

A regra que guia a organização: **a regra de negócio mora em `models/` e tem teste; as telas só mostram e chamam essas funções.** O total que aparece no card, na prévia do formulário e no detalhe é sempre calculado pela mesma função, `detalharTotal`.

## Decisões técnicas

| Decisão | Por quê |
|---|---|
| Componentes standalone, `signal`, `computed`, `input()` e `output()` | É o jeito atual do Angular; o estado da tela fica explícito e se atualiza sozinho |
| `PedidosService` como única fonte dos pedidos | Lista, detalhe e painel leem do mesmo lugar; um pedido pago no detalhe já aparece pago no painel |
| Toda resposta da API passa por `validarPedido` | O que vem de fora é `unknown` até ser conferido; um pedido quebrado não derruba a tela |
| `Logger` como classe abstrata, com duas versões | O app usa o `ConsoleLogger`; os testes usam o `SilencioLogger` |
| Configuração por `InjectionToken` (`APP_CONFIG`) | O endereço da API e o tempo da busca ficam num lugar só |
| Login simulado e guard funcional | Demonstra a proteção de rotas; não é segurança de verdade (não há senha nem servidor de autenticação) |
| Lazy loading em `/pedidos` e `/painel` | Essas telas só são baixadas quando alguém as abre |
| Angular Material com tema Material 3 | Componentes prontos, acessíveis e consistentes; a cor vem das variáveis do tema |
| Datas e valores em pt-BR | `LOCALE_ID` e `DEFAULT_CURRENCY_CODE`, numa função usada também pelos testes |

O detalhamento está no PDF de decisões técnicas entregue no Moodle.

## Testes

36 testes em 10 arquivos, todos passando (`npm test`):

| O que é testado | Arquivo |
|---|---|
| Regras de negócio: frete, total, cupom, mudança de status, contagem | `models/*.spec.ts` |
| Validação dos dados da API e busca sem acento | `models/validacao.spec.ts`, `models/busca.spec.ts` |
| Pipe de status | `shared/status-pedido.pipe.spec.ts` |
| Guard de rota | `core/autenticado.guard.spec.ts` |
| PedidosService com GET, POST, PUT e erro, usando `HttpTestingController` | `core/pedidos.service.spec.ts` |
| Validadores próprios do formulário | `pedidos/validadores.spec.ts` |
| Integração: formulário, regras, service, HTTP e navegação juntos | `pedidos/novo-pedido/novo-pedido.spec.ts` |

A tela foi conferida também em 375 px de largura (celular pequeno), sem rolagem lateral.

## Ligação com a rubrica

| Item | Onde está |
|---|---|
| 1.1 Projeto com Angular CLI e estrutura inicial | `ng new`, `ng add @angular/material`, pastas por domínio (etapa 1) |
| 1.2 Componentes bem organizados | Cada componente com `.ts`, `.html` e `.css` na pasta do seu assunto |
| 1.3 Data binding | `{{ }}`, `[pedido]`, `[formControl]`, `[disabled]` |
| 1.4 Diretivas e eventos | `@for`, `@if`, `@empty`, `(click)`, `(abrir)`, diretiva própria `appCorDoStatus` |
| 2.1 Componentes reutilizáveis | `CardPedido` recebe `input()` e avisa com `output()` |
| 2.2 Serviços com a lógica compartilhada | `PedidosService`, `Sessao` |
| 2.3 Injeção de dependência | `inject()`, `Logger` abstrato, `APP_CONFIG` com `factory` |
| 2.4 Estrutura modular | Pastas por domínio, `UiModule`, rotas filhas em `pedidos.routes.ts` |
| 3.1 Formulário reativo com validações | `NovoPedido`: `FormBuilder.nonNullable`, `FormArray`, 4 validadores próprios |
| 3.2 HttpClient | GET, POST e PUT no `PedidosService`, com tratamento de erro |
| 3.3 RxJS e observables | Busca com `debounceTime`, `distinctUntilChanged`, `map` e `toSignal` |
| 3.4 Estado previsível | Signals privados no service, expostos só para leitura |
| 4.1 Rotas dinâmicas, guard e lazy loading | `/pedidos/:id`, `autenticadoGuard`, `loadChildren` e `loadComponent` |
| 4.2 Interface consistente e responsiva | Angular Material (M3), grade responsiva, barra adaptada ao celular |
| 4.3 Testes unitários e de integração | 36 testes, incluindo um de integração |
| 4.4 Validação dos fluxos e uso crítico de IA | [REGISTRO-IA.md](REGISTRO-IA.md) e o PDF |

## Uso de IA

Usei o Claude (Anthropic), no Claude Code, durante todo o projeto. Cada uso está no [REGISTRO-IA.md](REGISTRO-IA.md): o que pedi, o que a IA sugeriu, o que eu conferi e o que mudou. Vários problemas foram pegos só ao abrir o app no navegador, porque o build e os testes passavam. Exemplos: a barra sem cor, o formulário que ficava vermelho depois de salvar e o login que recarregava a página.

## Histórico

Cada etapa do projeto virou um commit com o nome `etapa N: ...` (de 1 a 9; a etapa 8 tem dois, porque o teste de integração entrou depois), para que a evolução possa ser acompanhada pelo histórico do GitHub.

# Registro do uso de IA

O enunciado permite usar IA, desde que cada sugestão seja **avaliada, ajustada e justificada**, e que a ferramenta seja **citada como fonte**. Este arquivo guarda cada uso, do primeiro ao último.

## Modelo de entrada

```
### Entrada N · DD/MM · Etapa X
- **Ferramenta:** qual IA e onde
- **O que eu pedi:** o pedido, com as minhas palavras
- **O que a IA sugeriu:** um resumo ou o trecho principal
- **Avaliação crítica:** estava certo? Como eu conferi?
- **O que eu mudei e por quê:** o ajuste e a justificativa (se não mudei nada, por que aceitei)
- **Evidência:** o commit, o diff ou o print
```

---

## Entradas

### Entrada 1 · 06/12 · Etapa 0 (planejamento)
- **Ferramenta:** Claude (Anthropic), no Claude Code, usado como professor nos meus estudos.
- **O que eu pedi:** um plano para o projeto final de Angular, com o mesmo método do projeto de TypeScript (uma etapa por commit, explicada depois).
- **O que a IA sugeriu:** duas opções de tema (evoluir o Pedido Certo ou continuar a Loja do Café da aula), Angular Material como biblioteca de interface, 5 telas com rotas, pastas organizadas por domínio e 9 etapas ligadas aos 16 itens da rubrica.
- **Avaliação crítica:** concordei com o plano. Ligar cada etapa a itens da rubrica me deixou ver o que faltava a cada commit, e o método (uma etapa por commit, explicada depois) era o mesmo do meu projeto de TypeScript.
- **O que eu mudei e por quê:** escolhi o **Pedido Certo**, porque é um sistema de gestão (um dos contextos do enunciado), as regras de negócio eu já conheço do projeto de TypeScript e o resultado fica diferente do código feito ao vivo na aula.
- **Evidência:** `PLANO-DO-PROJETO.md` na minha pasta de estudos.

### Entrada 2 · 06/12 · Etapa 1 (projeto, Material e pastas)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** criar o projeto Angular, instalar o Angular Material e montar a estrutura de pastas por domínio.
- **O que a IA sugeriu:** `ng new` com CSS e sem SSR, `ng add @angular/material`, as pastas `core/`, `pedidos/`, `painel/`, `shared/` e `models/` (cada uma com um `LEIA-ME.md` dizendo o que mora nela) e uma tela inicial com a barra do topo do Material.
- **Avaliação crítica:**
  - Na primeira versão, a barra do topo apareceu **sem cor**: o atributo `color="primary"` não funciona mais no Material 3. A correção foi usar as variáveis do tema (`--mat-toolbar-container-background-color`). Ponto de atenção: muita sugestão de IA e de tutorial ainda usa o jeito antigo.
  - O `ng new` gera a página com `lang="en"` e o título `PedidoCertoAngular`. Troquei para `pt-BR` e `Pedido Certo`, porque o app é para o Brasil.
  - Concordo com as pastas por domínio: foi a crítica que o professor fez ao projeto de um colega na aula de 03/12 (componentes jogados na raiz, sem dizer quem é quem).
- **O que eu mudei e por quê:** não mudei o código. Aceitei as duas correções (cor da barra e idioma da página) porque o problema e a correção aparecem na tela.
- **Evidência:** o commit da etapa 1.

### Entrada 3 · 06/12 · Etapa 2 (modelos e regras)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** trazer os tipos e as regras de negócio do Pedido Certo em TypeScript para a pasta `models/`, com testes.
- **O que a IA sugeriu:** copiar `tipos`, `frete`, `regras`, `validacao` e `utilitarios`, com cinco adaptações para o Angular:
  - o id passa a vir do servidor (`NovoPedido`);
  - o total vira um objeto com nomes, e não uma tupla;
  - um campo novo, `criadoEm`;
  - a lista de cupons;
  - a validação passa a aceitar qualquer status.
  
  O texto em reais (`emReais`) saiu, porque no Angular quem formata é o pipe `currency`.
- **Avaliação crítica:**
  - A regra "pedido da API entra como pendente" fazia sentido no projeto de TypeScript, mas aqui quebraria a lista: a API guarda pedidos já pagos e enviados. Mudou para "qualquer status válido".
  - O `tsconfig` do Angular é mais rígido (`noPropertyAccessFromIndexSignature`): `valor.id` virou `valor['id']` na validação.
  - 18 testes passando (`ng test`).
  - A regra "todo pedido da API chega pendente" era do projeto anterior; mudar para "qualquer status válido" foi a decisão certa para esta API.
- **O que eu mudei e por quê:** não mudei. As regras são as mesmas que eu já conhecia do projeto de TypeScript, e a mudança na regra de status faz sentido: a regra antiga esconderia da lista os pedidos já pagos e enviados.
- **Evidência:** o commit da etapa 2.

### Entrada 4 · 06/12 · Etapa 3 (lista de pedidos, pipe e diretiva)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** a primeira tela de verdade: a lista de pedidos com filtro por status, usando componentes do Material.
- **O que a IA sugeriu:**
  - dados de exemplo em `models/pedidos-exemplo.ts`, um pedido para cada status;
  - o pipe `statusPedido`, que só chama `rotuloStatus` (a regra continua em `models/`, onde já tem teste);
  - a diretiva `[appCorDoStatus]`, com as cores num lugar só (`styles.css`);
  - dois componentes: `card-pedido` (só mostra, recebe `input` e avisa com `output`) e `lista-pedidos` (guarda o filtro com `signal` e calcula a lista com `computed`).
- **Avaliação crítica:**
  - Conferido no navegador: o filtro "Pago" mostra só o pedido 2, e o total dele (R$ 193,41 = 214,90 menos 10% do BEMVINDO10, frete grátis) bate com a regra.
  - Os valores saem como `R$77.65` e as datas no formato americano (`12/1/26, 10:20 AM`). Falta configurar o idioma (`LOCALE_ID`), o que fica para a etapa 4.
  - Durante o trabalho, os `LEIA-ME.md` de `pedidos/` e `shared/` foram apagados sem motivo. Foram restaurados antes do commit.
  - Achei importante que a revisão tenha conferido o total de um pedido à mão: é a mesma conta que eu faria para homologar a tela.
- **O que eu mudei e por quê:** não mudei. Concordo com a restauração dos LEIA-ME apagados antes do commit, porque eles explicam o que mora em cada pasta.
- **Evidência:** o commit da etapa 3.

### Entrada 5 · 06/12 · Etapa 4 (services, Logger, configuração e idioma)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** tirar os pedidos de dentro da tela e levar para um service, criar o Logger e a configuração, e corrigir o formato americano de datas e valores.
- **O que a IA sugeriu:**
  - `PedidosService` com `@Service()`: a lista fica num `signal` privado e as telas só leem (`asReadonly`);
  - `Logger` como classe abstrata (o contrato), com `ConsoleLogger` e `SilencioLogger`, escolhido no `app.config.ts`;
  - `APP_CONFIG`, um `InjectionToken` com `factory`, para `apiUrl` e o tempo do debounce;
  - `LOCALE_ID 'pt-BR'`, `DEFAULT_CURRENCY_CODE 'BRL'` e `registerLocaleData`;
  - `UiModule`, um NgModule que junta Material, pipes e a diretiva num kit só.
- **Avaliação crítica:**
  - Os 2 testes do `App` quebraram: no teste não existe o `app.config.ts`, então ninguém entregava o `Logger`. A correção foi prover o `SilencioLogger` no próprio teste. Mostra que trocar a implementação é fácil, e que o teste precisa dizer qual quer.
  - Conferido no navegador: `R$ 77,65` e `01/12/2026 10:20`, e o console mostra `[pedido-certo] 5 pedidos de exemplo carregados`.
  - O `UiModule` é um jeito antigo (NgModule). Ficou porque o enunciado pede, mas os componentes novos poderiam importar as peças direto.
  - A troca para pt-BR resolveu o que mais incomodava na tela: valores e datas no formato americano.
- **O que eu mudei e por quê:** não mudei. O Logger com duas versões me ajudou a entender a injeção de dependência: o mesmo service usa o logger do console no app e o mudo nos testes.
- **Evidência:** o commit da etapa 4.

### Entrada 6 · 06/12 · Etapa 5 (API simulada, HTTP e busca)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** trocar os pedidos de exemplo por uma API de verdade (simulada) e criar a busca por cliente ou produto.
- **O que a IA sugeriu:**
  - json-server 0.17.4 com `db.json` e `proxy.conf.json` (o Angular chama `/api` e o proxy leva para a porta 3000, sem problema de CORS);
  - `npm run dev`, com o `concurrently`, para subir a API e o Angular com um comando só;
  - `provideHttpClient(withFetch())` e o `PedidosService` com `carregar` (GET), `criar` (POST) e `atualizar` (PUT), cada resposta conferida pelo `validarPedido`;
  - busca com `FormControl`, `debounceTime`, `distinctUntilChanged` e `toSignal`, ignorando acentos.
- **Avaliação crítica:**
  - Coloquei de propósito um pedido quebrado no `db.json` (o 8: preço em texto, região "lua", status "perdido"). Ele foi recusado, com os três motivos no console, e os outros 7 apareceram normalmente. É a prova de que a validação da etapa 2 protege a tela.
  - A busca "cafe" acha "Café especial": a comparação tira os acentos (`normalizar`, em `models/busca.ts`).
  - O build passou a avisar que o pacote inicial tem 546 kB (o limite é 500 kB). Ficou anotado para a etapa 7, quando o lazy loading tira telas do pacote inicial.
  - O pedido 8 recusado com os três motivos no console foi a melhor demonstração de por que validar o que vem da API.
- **O que eu mudei e por quê:** não mudei. Concordo em manter o pedido quebrado no db.json, porque ele prova na prática que a validação protege a tela.
- **Evidência:** o commit da etapa 5.

### Entrada 7 · 06/12 · Etapa 6 (formulário de novo pedido)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** um formulário reativo para criar pedidos, com validações de verdade e prévia do total.
- **O que a IA sugeriu:**
  - `FormBuilder.nonNullable`, com `required` e `email` do Angular;
  - quatro validadores próprios em `pedidos/validadores.ts`: `nomeCompleto`, `maiorQueZero`, `inteiro` e `cupomValido`;
  - os itens num `FormArray`, com botões para adicionar e remover;
  - a região num `mat-select` e a prévia do total usando as mesmas funções da etapa 2 (`criarPedido` e `detalharTotal`);
  - salvar com POST pelo `PedidosService`.
- **Avaliação crítica:**
  - Testado no navegador: enviar vazio mostra todas as mensagens; "Helena" sozinho mostra "Informe nome e sobrenome".
  - Conferi a prévia à mão: R$ 150,00 menos R$ 20,00 (DESCONTO20, digitado em minúsculas) mais R$ 7,85 de frete Sul = R$ 137,85. Bateu.
  - **Bug pego no navegador:** depois de salvar, o formulário limpava mas ficava todo vermelho. O `form.reset()` não apaga a marca de "já enviado" que o Material usa para mostrar erros. Troquei por `resetForm()`, da diretiva do formulário. Build e testes não pegariam isso.
  - O `Validators.min(0)` aceitaria preço zero; por isso o validador próprio `maiorQueZero`.
  - O bug do formulário vermelho mostrou que build e testes passando não garantem que a tela está certa.
- **O que eu mudei e por quê:** não mudei. Aceitei a troca por resetForm() porque o bug aparecia na tela e sumiu depois da correção.
- **Evidência:** o commit da etapa 6.

### Entrada 8 · 06/12 · Etapa 7 (rotas, guard, detalhe e painel)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** separar o app em telas com rotas, proteger as telas com login e criar o detalhe do pedido e o painel.
- **O que a IA sugeriu:**
  - `/login` com entrada simulada (só o nome, guardado na `sessionStorage`) e o guard funcional `autenticadoGuard`, que manda para o login lembrando aonde a pessoa ia (`?voltarPara=`);
  - `/pedidos` com `loadChildren` (lista, `novo` e `:id`) e `/painel` com `loadComponent`; redirect de `''` e `'**'` para a lista;
  - `withComponentInputBinding`: o `:id` da URL chega no detalhe como `input()`;
  - no detalhe, os botões pagar, enviar, entregar e cancelar ficam ativos conforme `podeMudarPara` e salvam com PUT;
  - na barra, `routerLink` e `routerLinkActive`, com os textos virando só ícones no celular.
- **Avaliação crítica:**
  - **Bug pego no navegador:** no login, apertar Enter recarregava a página inteira e perdia o `voltarPara`. O `<form>` não tinha `[formGroup]`, e sem ele o Angular não assume o envio. Corrigido com um `FormGroup`.
  - **O lazy loading não diminuiu o pacote como esperado:** o login (que carrega de cara) importava o `UiModule` inteiro, e com ele todo o Material. Importando só as 4 peças que o login usa, o pacote inicial caiu de 670 kB para 539 kB. O limite de aviso foi de 500 kB para 600 kB, de forma consciente: o que sobrou é a base do Angular, do roteador, dos formulários, do HTTP e do Material.
  - Testado: `/painel` sem login vai para o login e volta ao painel depois; contagem 2/2/1/1/1 e faturamento de R$ 496,77 conferidos à mão; pedido 1 pago pelo botão (Pagar e Entregar desativam, Enviar ativa); `/qualquer-coisa` volta para a lista; `/pedidos/999` mostra "não encontrado".
  - O login é simulado e a sessão fica no navegador: não é segurança de verdade, só demonstra o guard.
  - Concordo que o login é só uma demonstração: num sistema real, quem protege os dados é o servidor.
- **O que eu mudei e por quê:** não mudei. Testei no navegador: paguei, enviei e entreguei o pedido 1, e o log da API mostrou os três PUT. Aceitei subir o limite do pacote para 600 kB porque o motivo ficou explicado.
- **Evidência:** o commit da etapa 7.

### Entrada 9 · 06/12 · Etapa 8 (testes e responsividade)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** testes para as partes novas e a conferência da tela em 375 px de largura (um celular pequeno).
- **O que a IA sugeriu:**
  - teste do pipe `statusPedido` (os 5 textos);
  - teste do guard (logado passa; não logado vai para `/login?voltarPara=...`; depois de sair, volta a barrar), rodando com `TestBed.runInInjectionContext`;
  - teste do `PedidosService` com `HttpTestingController`: GET com contagem, pedido quebrado descartado, erro 500 com mensagem, POST sem id, PUT trocando o pedido, e `garantirCarregado` buscando uma vez só;
  - testes dos 4 validadores próprios e da busca sem acento.
  - Total: 34 testes em 9 arquivos, todos passando (eram 18).
- **Avaliação crítica:**
  - **A 375 px a página ficava com 459 px de largura:** o menu da barra não cabia (o botão Sair sumia) e os 6 filtros vazavam. Corrigido com botões só de ícone no celular e a fileira de filtros rolando para o lado. Depois da correção, as quatro telas medem 375 px.
  - O `afterEach(() => http.verify())` garante que nenhum teste deixa chamada HTTP sem resposta.
  - Os testes de tela (componentes) ficaram de fora. A prioridade foi a regra de negócio, o service e o guard, que é o que o professor cobra.
  - A tela no celular foi conferida em 375 px, e a página parou de ficar mais larga que a tela.
- **O que eu mudei e por quê:** não mudei. Concordo em priorizar os testes de regra de negócio, service e guard, que são o que a disciplina mais cobra.
- **Evidência:** o commit da etapa 8.

### Entrada 10 · 06/12 · Etapa 8, complemento (teste de integração)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** conferir a rubrica de novo. O item 4.3 pede testes unitários **e de integração**, e até aqui só havia unitários.
- **O que a IA sugeriu:** um teste que monta a tela de novo pedido de verdade e confere a cadeia inteira: formulário vazio não envia; formulário preenchido mostra a prévia, faz o POST com status "pendente" e o cupom certo, e abre o detalhe do pedido criado.
- **Avaliação crítica:**
  - O teste falhou na primeira vez: a prévia saiu como `$150.00`. O idioma brasileiro só existia dentro do `app.config.ts`, e o teste não usa esse arquivo. A correção foi criar `provideLocalePtBr()` em `core/locale.ts`, usado pelo app e pelo teste. Assim, o teste vê a tela como o usuário vê.
  - Conferido no navegador que o app continua mostrando `R$ 193,41`.
  - 36 testes em 10 arquivos, todos passando.
  - O próprio teste pegou um erro de idioma: mostra que o teste de integração vale a pena.
- **O que eu mudei e por quê:** não mudei. Concordo com a função provideLocalePtBr(): o teste precisa ver a tela como o usuário vê.
- **Evidência:** o commit do complemento da etapa 8.

### Entrada 11 · 06/12 · Etapa 9 (documentação e entrega)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** o README, a revisão do registro de IA e o PDF de decisões técnicas, com os textos mostrados para mim antes de publicar.
- **O que a IA sugeriu:**
  - um README em português no lugar do texto padrão do `ng new` (que estava em inglês e não dizia como rodar a API);
  - os `LEIA-ME.md` das pastas atualizados (o do painel ainda falava no futuro);
  - o PDF com os 9 itens do enunciado e uma seção de avaliação crítica (más práticas, desempenho e segurança).
- **Avaliação crítica:**
  - Li e aprovei os textos antes da publicação.
  - O `models/LEIA-ME.md` tinha sido apagado no commit da etapa 2 sem ninguém perceber. Foi recriado nesta etapa.
  - README desatualizado é uma das críticas que o professor fez em aula: por isso o README descreve o estado final, com a ligação de cada item da rubrica.
  - O README agora explica como rodar a API junto com o Angular, o que o texto padrão do ng new não fazia.
- **O que eu mudei e por quê:** revisei e aprovei o README e o PDF antes da publicação. Na revisão final antes da entrega, foram corrigidas duas imprecisões do README: a versão mínima do Node e a explicação de que a etapa 8 tem dois commits.
- **Evidência:** o commit da etapa 9 e o PDF entregue no Moodle.

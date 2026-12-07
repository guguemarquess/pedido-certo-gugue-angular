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
- **Avaliação crítica:** _a preencher depois da minha revisão._
- **O que eu mudei e por quê:** escolhi o **Pedido Certo**, porque é um sistema de gestão (um dos contextos do enunciado), as regras de negócio eu já conheço do projeto de TypeScript e o resultado fica diferente do código feito ao vivo na aula.
- **Evidência:** `PLANO-DO-PROJETO.md` na minha pasta de estudos.

### Entrada 2 · 06/12 · Etapa 1 (projeto, Material e pastas)
- **Ferramenta:** Claude (Anthropic), no Claude Code.
- **O que eu pedi:** criar o projeto Angular, instalar o Angular Material e montar a estrutura de pastas por domínio.
- **O que a IA sugeriu:** `ng new` com CSS e sem SSR, `ng add @angular/material`, as pastas `core/`, `pedidos/`, `painel/`, `shared/` e `models/` (cada uma com um `LEIA-ME.md` dizendo o que mora nela) e uma tela inicial com a barra do topo do Material.
- **Avaliação crítica:**
  - Na primeira versão, a barra do topo apareceu **sem cor**: o atributo `color="primary"` não funciona mais no Material 3. A correção foi usar as variáveis do tema (`--mat-toolbar-container-background-color`). Ponto de atenção: muita sugestão de IA e de tutorial ainda usa o jeito antigo.
  - O `ng new` gera a página com `lang="en"` e o título `PedidoCertoAngular`. Troquei para `pt-BR` e `Pedido Certo`, porque o app é para o Brasil.
  - _O restante a preencher depois da minha revisão._
- **O que eu mudei e por quê:** _a preencher._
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
  - _A preencher depois da minha revisão._
- **O que eu mudei e por quê:** _a preencher._
- **Evidência:** o commit da etapa 2.

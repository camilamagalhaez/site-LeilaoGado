# Site Leilão do Gado

> Este projeto foi desenvolvido para a disciplina de Desenvolvimento Front-End (DCC 207).
> 

## Sobre o Projeto

Este projeto é uma aplicação web desenvolvida com React e TypeScript que simula um leilão de gado interativo em tempo real. A aplicação permite ao usuário visualizar uma lista dinâmica de animais carregados a partir de um arquivo JSON, acompanhar informações detalhadas de cada vaca e interagir com o sistema de leilão de forma intuitiva.

O sistema oferece funcionalidades como favoritar animais, realizar lances e acompanhar um temporizador de leilão com opção de pausar e retomar, proporcionando uma experiência próxima à de um leilão real. As interações refletem imediatamente na interface, garantindo fluidez e resposta em tempo real.

## Funcionalidades Desenvolvidas na 1ª Parte

### Componentização da Interface

Nesta etapa foi desenvolvida toda a estrutura visual da aplicação utilizando React e TypeScript, com foco na criação de componentes reutilizáveis e organização da interface.

Os principais componentes implementados foram:

- **Header:** responsável pela navegação e identificação da aplicação.
- **Banner:** exibe a apresentação inicial do sistema de leilão.
- **CardVaca:** componente responsável por exibir as informações individuais de cada animal, como imagem, nome e dados do leilão.
- **Footer:** contém as informações finais da página.

Nessa primeira versão da aplicação, os dados eram estáticos e o objetivo foi apenas estruturar a árvore de componentes e construir uma interface organizada, sem utilização de estados ou interação dinâmica.

## Funcionalidades Desenvolvidas na 2ª Parte

### useState

Nesta etapa foram adicionadas funcionalidades interativas por meio do gerenciamento de estados com o **useState**, tornando a aplicação dinâmica.

- **Sistema de favoritos:** mantém uma lista com os IDs das vacas favoritados pelo usuário. Ao clicar no ícone de coração, a aplicação verifica se o animal já está favoritado. Caso esteja, seu ID é removido da lista utilizando `filter`; caso contrário, ele é adicionado, atualizando imediatamente a interface.
- **Controle do leilão:** implementa um estado responsável por pausar e retomar o leilão. Quando pausado, determinadas ações da aplicação ficam indisponíveis até que o leilão seja retomado.
- **Sistema de lances:** cada vaca possui um estado que armazena o valor atual do lance. Ao clicar no botão **"Dar Lance +500"**, o valor é incrementado em R$ 500 utilizando atualização de estado. Enquanto o leilão estiver pausado, o botão permanece desabilitado (`disabled`), impedindo novos lances.

🔗 **Link Repositório:** https://github.com/ufjf-dcc207/ufjf-dcc207-2025-3-a-sem2-webwizard

## Funcionalidades Desenvolvidas na 3ª Parte

### useEffect

- **Controle do timer do leilão:** implementa a contagem regressiva de 15 minutos utilizando `setTimeout`, decrementando o tempo a cada segundo. O timer respeita o estado de pausa, congelando e retomando a contagem corretamente. Também é encerrado ao chegar em zero para evitar valores negativos e utiliza a limpeza do `timeout` para impedir múltiplos temporizadores e vazamentos de memória, mantendo a lógica sincronizada com a interface.

### useReducer

- **Gerenciamento centralizado do carrinho:** controla cinco ações principais:
    - `ADICIONAR`: insere uma nova vaca no carrinho com quantidade inicial.
    - `REMOVER`: elimina completamente um item do carrinho.
    - `INCREMENTAR`: aumenta a quantidade de um item.
    - `DECREMENTAR`: reduz a quantidade, respeitando o limite mínimo de uma unidade.
    - `LIMPAR`: esvazia completamente o carrinho.

### useRef

- **Modal de confirmação de compra:** permite acessar diretamente o DOM sem renderizações desnecessárias, abrindo e fechando a modal por meio da adição e remoção da classe `ativo`. Ao clicar em **"🔗 Amarrar"**, a modal exibe os dados da vaca (nome e lance atual) e permite confirmar a compra, acionando a ação `ADICIONAR` do reducer para incluir o animal no carrinho.

🔗 **Link Repositório:** https://github.com/ufjf-dcc207/ufjf-dcc207-2025-3-a-sem03-webwizard3

## Evolução do Projeto

Este projeto foi desenvolvido em três etapas ao longo da disciplina de Desenvolvimento Front-End (DCC 207). Cada etapa introduziu novos conceitos do React, desde a componentização da interface até o gerenciamento de estados e manipulação avançada utilizando Hooks.

## Tecnologias Utilizadas

- React
- TypeScript
- Vite
- CSS
- HTML5

## Preview da Aplicação

![Preview 1](imagens/preview1.png)

![Preview 2](imagens/preview2.png)
# Site Leilão do Gado

> Participantes do projeto:
> - Camila Magalhães Oliveira - número da matrícula: 202476044

## Sobre o Projeto:
Este projeto é uma aplicação web desenvolvida com React e TypeScript que simula um leilão de gado interativo em tempo real. A aplicação permite ao usuário visualizar uma lista dinâmica de animais carregados a partir de um arquivo JSON, acompanhar informações detalhadas de cada vaca e interagir com o sistema de leilão de forma intuitiva.

O sistema oferece funcionalidades como favoritar animais, realizar lances, e acompanhar um temporizador de leilão com opção de pausar e retomar, proporcionando uma experiência próxima à de um leilão real. As interações refletem imediatamente na interface, garantindo fluidez e resposta em tempo real.


## **Funcionalidades Desenvolvidas no 3º Trabalho**

### **useEffect:**

- **Controle do timer do leilão:** Implementa a contagem regressiva de 15 minutos com setTimeout, decrementando o tempo a cada segundo. O timer respeita o estado de pausa, congelando e retomando a contagem corretamente, é finalizado ao chegar em zero para evitar valores negativos e utiliza limpeza do timeout para impedir múltiplos timers e vazamento de memória, mantendo a lógica de tempo sincronizada com a interface.

### **useReducer:**

- **Gerenciamento centralizado do carrinho:** Controla 5 ações principais:
    - `ADICIONAR`: insere novo item (vaca) no carrinho com quantidade inicial
    - `REMOVER`: elimina item completamente do carrinho
    - `INCREMENTAR`: aumenta a quantidade de um item
    - `DECREMENTAR`: reduz a quantidade (com limite mínimo de 1)
    - `LIMPAR`: esvazia completamente o carrinho

### **useRef:**

- **Modal de confirmação de compra:** Acessa diretamente o DOM sem renderizações desnecessárias, abrindo/fechando a modal adicionando/removendo a classe ativo Quando o usuário clica em "🔗 Amarrar", a modal exibe os dados da vaca (nome e lance atual) e permite confirmar a compra, que dispara a ação ADICIONAR do reducer.

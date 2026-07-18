export type ItemCarrinho = {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
};

export type Acao = {
  type: 'ADICIONAR' | 'REMOVER' | 'INCREMENTAR' | 'DECREMENTAR' | 'LIMPAR';
  payload?: any;
};

export type Estado = {
  itens: ItemCarrinho[];
};

export const estadoInicial: Estado = {
  itens: [],
};

export function carrinhoReducer(estado: Estado, acao: Acao): Estado {
  if (acao.type === 'ADICIONAR') {
    return {
      itens: [...estado.itens, acao.payload],
    };
  }

  if (acao.type === 'REMOVER') {
    return {
      itens: estado.itens.filter((item: any) => item.id !== acao.payload),
    };
  }

  if (acao.type === 'INCREMENTAR') {
    return {
      itens: estado.itens.map((item: any) => {
        if (item.id === acao.payload) {
          item.quantidade++;
        }
        return item;
      }),
    };
  }

  if (acao.type === 'DECREMENTAR') {
    return {
      itens: estado.itens.map((item: any) => {
        if (item.id === acao.payload && item.quantidade > 1) {
          item.quantidade--;
        }
        return item;
      }),
    };
  }

  if (acao.type === 'LIMPAR') {
    return { itens: [] };
  }

  return estado;
}


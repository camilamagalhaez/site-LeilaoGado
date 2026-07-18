import { createContext, useReducer } from 'react';
import { carrinhoReducer, estadoInicial } from './carrinhoReducer';

type CarrinhoContextType = {
  estado: { itens: any[] };
  dispatch: any;
};

export const CarrinhoContext = createContext<CarrinhoContextType | null>(null);

export function CarrinhoProvider({ children }: any) {
  const [estado, dispatch] = useReducer(carrinhoReducer, estadoInicial);

  return (
    <CarrinhoContext.Provider value={{ estado, dispatch }}>
      {children}
    </CarrinhoContext.Provider>
  );
}

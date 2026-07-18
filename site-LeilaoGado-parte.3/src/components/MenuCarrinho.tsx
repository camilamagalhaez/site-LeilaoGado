import { useContext } from 'react';
import { CarrinhoContext } from '../CarrinhoContext';
import './MenuCarrinho.css';

type MenuCarrinhoProps = { onClose: () => void };

export default function MenuCarrinho({ onClose }: MenuCarrinhoProps) {
  const carrinhoContext = useContext(CarrinhoContext);
  if (!carrinhoContext) return null;

  const { estado, dispatch } = carrinhoContext;
  const total = estado.itens.reduce((acc: number, item: any) => acc + item.preco * item.quantidade, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-carrinho" onClick={(e) => e.stopPropagation()}>
        <h3>🛒 Carrinho ({estado.itens.length})</h3>

        {estado.itens.length === 0 ? (
          <p className="vazio">Nenhuma vaca comprada</p>
        ) : (
          <>
            <div className="itens">
              {estado.itens.map((item: any) => (
                <div key={item.id} className="item">
                  <div className="item-info">
                    <p><strong>{item.nome}</strong></p>
                    <p className="preco">R$ {item.preco}</p>
                  </div>
                  <div className="controles">
                    <button onClick={() => dispatch({ type: 'DECREMENTAR', payload: item.id })}>➖</button>
                    <span>{item.quantidade}</span>
                    <button onClick={() => dispatch({ type: 'INCREMENTAR', payload: item.id })}>➕</button>
                    <button className="remover" onClick={() => dispatch({ type: 'REMOVER', payload: item.id })}>❌</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="total">
              <p><strong>Total: R$ {total}</strong></p>
              <button className="limpar" onClick={() => dispatch({ type: 'LIMPAR' })}>🗑️ Limpar</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

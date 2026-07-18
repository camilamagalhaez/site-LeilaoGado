import { useRef, useContext } from 'react';
import { createPortal } from 'react-dom';
import { CarrinhoContext } from '../CarrinhoContext';
import './ModalAmarrarVaca.css';

type ModalProps = {
  id: number;
  nome: string;
  preco: number;
  pausado: boolean;
};

export const ModalAmarrarVaca = ({ id, nome, preco, pausado }: ModalProps) => {
  const modalRef = useRef<any>(null);
  const carrinhoContext = useContext(CarrinhoContext);
  
  if (!carrinhoContext) return null;
  
  const { dispatch } = carrinhoContext;

  function abrir() {
    if (modalRef.current) {
      modalRef.current.classList.add('ativo');
    }
  }

  function fechar() {
    if (modalRef.current) {
      modalRef.current.classList.remove('ativo');
    }
  }

  function comprar() {
    dispatch({ type: 'ADICIONAR', payload: { id, nome, preco, quantidade: 1 } });
    fechar();
  }

  return (
    <>
      <button className="btn-amarrar" onClick={abrir} disabled={pausado}>
        🔗 Amarrar
      </button>

      {createPortal(
        <div ref={modalRef} className="modal" onClick={fechar}>
          <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
            <h3>Confirmar Compra</h3>
            <p><strong>{nome}</strong></p>
            <p className="modal-preco">R$ {preco}</p>
            <div className="modal-botoes">
              <button className="btn-confirmar" onClick={comprar}>
                ✅ Confirmar
              </button>
              <button className="btn-cancelar" onClick={fechar}>
                ❌ Cancelar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

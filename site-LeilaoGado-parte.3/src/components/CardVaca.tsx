import { useState } from 'react';
import { ModalAmarrarVaca } from './ModalAmarrarVaca';
import './CardVaca.css';

type CardVacaProps = {
  id: number;
  nome: string;
  raca: string;
  peso: string;
  idade: number;
  preco: number;
  imagem: string;
  pausado: boolean;
  isFavorito: boolean;
  onToggleFavorito: (id: number) => void;
}

function CardVaca({ id, nome, raca, peso, idade, preco, imagem, isFavorito, pausado, onToggleFavorito}: CardVacaProps) {
  const [lance, setLance] = useState(preco);

  function darLance() {
    setLance(lance + 500);
  }

  return (
    <div className="card-vaca">
      <div className="card-imagem">
        <img src={imagem} alt={nome} />
      </div>
      <div className="card-info">
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Raça:</strong> {raca}</p>
        <p><strong>Peso:</strong> {peso}</p>
        <p><strong>Idade:</strong> {idade}</p>

        <p className="lance-valor">Lance: R$ {lance}</p>
      

      <button className="btn-favorito" onClick={() => onToggleFavorito(id)}>
        {isFavorito ? '❤️ Favorito' : '🤍 Favoritar'}
      </button>

      <button onClick={darLance} disabled={pausado}>
        Dar Lance +500
      </button>

      <ModalAmarrarVaca id={id} nome={nome} preco={lance} pausado={pausado} />
      </div>
    </div>
  );
}

export default CardVaca;

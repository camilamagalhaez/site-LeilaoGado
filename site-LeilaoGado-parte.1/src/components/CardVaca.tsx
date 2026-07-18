import './CardVaca.css';

interface CardVacaProps {
  nome: string;
  raca: string;
  peso: string;
  idade: number;
  preco: string;
  imagem: string;
}

function CardVaca({ nome, raca, peso, idade, preco, imagem }: CardVacaProps) {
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
        <p><strong>Preço:</strong> {preco}</p>
      </div>
      <button className="btn-comprar">Comprar</button>
    </div>
  );
}

export default CardVaca;

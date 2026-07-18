import { useContext, useEffect, useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import CardVaca from './components/CardVaca';
import MenuCarrinho from './components/MenuCarrinho';
import { CarrinhoContext, CarrinhoProvider } from './CarrinhoContext';
import Footer from './components/Footer';
import vacasData from './vacas.json';
import './App.css';

function AppContent() {

  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [pausado, setPausado] = useState(false);
  const [tempo, setTempo] = useState(900);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const carrinhoContext = useContext(CarrinhoContext);
  
  const { estado } = carrinhoContext!;

  useEffect(() => {
    if (pausado || tempo <= 0) return;
    const timer = setTimeout(() => setTempo(tempo - 1), 1000);
    return () => clearTimeout(timer);
  }, [tempo, pausado]);

  function toggleFavorito(id: number) {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter(f => f !== id));
    } else {
      setFavoritos(favoritos.concat(id));
    }
  }

  const minutos = Math.floor(tempo / 60);
  const segundos = tempo % 60;
  const tempoFormatado = minutos + ':' + (segundos < 10 ? '0' + segundos : segundos);

  return (
      <div className="App">
        <Header />
        <Banner />
        <div className="titulo-secao">
          <h2>🐂 Leilão do Gado 🐂</h2>
        </div>

        <div className="controles">
          <p>❤️ Favoritos: {favoritos.length}</p>
          <button onClick={() => setPausado(!pausado)}>
            {pausado ? '▶️ Retomar' : '⏸️ Pausar'}
          </button>
          <p>⏳ Tempo: {tempoFormatado}</p>
          <button
            className="btn-carrinho-controle"
            onClick={() => setCarrinhoAberto(!carrinhoAberto)}
          >
            🛒 Carrinho: {estado.itens.length}
          </button>
        </div>

        {carrinhoAberto && (
          <MenuCarrinho onClose={() => setCarrinhoAberto(false)} />
        )}

        <div className="conteudo-fundo">
          <div className="cards-container">
            {vacasData.map((vaca: any) => (
              <CardVaca
                key={vaca.id}
                id={vaca.id}
                nome={vaca.nome}
                raca={vaca.raca}
                peso={vaca.peso}
                idade={vaca.idade}
                preco={vaca.preco}
                imagem={vaca.imagem}
                isFavorito={favoritos.includes(vaca.id)}
                pausado={pausado}
                onToggleFavorito={toggleFavorito}
              />
            ))}
          </div>
          <div style={{height: '60px'}}></div>
        </div>
        <Footer />
      </div>
  );
}

function App() {
  return (
    <CarrinhoProvider>
      <AppContent />
    </CarrinhoProvider>
  );
}

export default App;

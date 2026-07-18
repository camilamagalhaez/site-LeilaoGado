import Header from './components/Header';
import Banner from './components/Banner';
import CardVaca from './components/CardVaca';
import Footer from './components/Footer';
import vacasData from './vacas.json';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Banner />
      <div className="titulo-secao">
        <h2>🐂 Leilão do Gado 🐂</h2>
      </div>
      <div className="conteudo-fundo">
        <div className="cards-container">
          {vacasData.map((vaca: any) => (
            <CardVaca
              key={vaca.id}
              nome={vaca.nome}
              raca={vaca.raca}
              peso={vaca.peso}
              idade={vaca.idade}
              preco={vaca.preco}
              imagem={vaca.imagem}
            />
          ))}
        </div>
        <div style={{height: '60px'}}></div>
      </div>
      <Footer />
    </div>
  );
}

export default App;

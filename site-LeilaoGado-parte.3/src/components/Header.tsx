import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="/assets/Logo-leilao.png" alt="Leilão do Gado" />
      </div>
      <nav>
        <ul>
          <li><a href="#">Sobre nós</a></li>
          <li><a href="#">Fale conosco</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;

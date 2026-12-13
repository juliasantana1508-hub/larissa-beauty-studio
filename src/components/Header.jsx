import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <Link to="/" className="logo">
        <span>LB</span>

        <div>
          <strong>LARISSA BARBOSA</strong>
          <small>STUDIO</small>
        </div>
      </Link>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#servicos">Serviços</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>

      <Link to="/cadastro" className="header-booking">
        Agendar horário
      </Link>

    </header>
  );
}

export default Header;
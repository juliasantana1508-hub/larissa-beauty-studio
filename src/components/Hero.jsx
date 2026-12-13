import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-brand">
          LARISSA BARBOSA STUDIO
        </p>

        <h1>
          Beleza que valoriza
          <br />
          quem você é.
        </h1>

        <p className="hero-description">
          Cada procedimento é feito com técnica,
          cuidado e atenção aos detalhes.
        </p>

        <Link to="/cadastro" className="hero-button">
          Agendar horário
        </Link>

      </div>

    </section>
  );
}

export default Hero;
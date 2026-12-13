import { Link, useNavigate } from "react-router-dom";

function Cadastro() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    // Por enquanto, apenas avançamos para a próxima tela.
    // Depois vamos conectar ao backend.
    navigate("/Agendamento");
  }

  return (
    <main className="register-page">

      <div className="register-container">

        <Link to="/" className="back-link">
          ← Voltar para o início
        </Link>

        <div className="register-card">

          <div className="register-header">

            <span className="register-logo">
              LB
            </span>

            <p className="section-label">
              LARISSA BARBOSA STUDIO
            </p>

            <h1>
              Crie sua conta
            </h1>

            <p>
              Cadastre seus dados para poder
              agendar seu horário.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">
                Nome completo
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Digite seu nome"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                E-mail
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="seuemail@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                WhatsApp
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="(11) 99999-9999"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Senha
              </label>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Crie uma senha"
                required
              />
            </div>

            <div className="form-terms">

              <input
                type="checkbox"
                id="terms"
                required
              />

              <label htmlFor="terms">
                Concordo com os termos de uso e
                política de privacidade.
              </label>

            </div>

            <button
              type="submit"
              className="register-button"
            >
              Criar minha conta
            </button>

          </form>

          <div className="register-footer">

            <p>
              Já possui uma conta?
            </p>

            <button
              type="button"
              onClick={() => navigate("/agendamento")}
              className="login-link"
            >
              Entrar
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Cadastro;
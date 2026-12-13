import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (
      email === "larissa@demo.com" &&
      senha === "larissa123"
    ) {
      localStorage.setItem(
        "adminLogado",
        JSON.stringify({
          nome: "Larissa Barbosa",
          email: "larissa@demo.com",
          tipo: "admin",
        })
      );

      navigate("/admin");
      return;
    }

    setErro("E-mail ou senha incorretos.");
  }

  return (
    <main className="admin-login-page">

      <div className="admin-login-container">

        <Link to="/" className="back-link">
          ← Voltar para o site
        </Link>

        <div className="admin-login-card">

          <div className="admin-login-header">

            <span className="admin-logo">
              LB
            </span>

            <span className="section-label">
              LARISSA BARBOSA STUDIO
            </span>

            <h1>Área administrativa</h1>

            <p>
              Acesse o painel para gerenciar sua agenda,
              clientes e solicitações.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label htmlFor="admin-email">
                E-mail
              </label>

              <input
                type="email"
                id="admin-email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Digite seu e-mail"
                required
              />

            </div>

            <div className="form-group">

              <label htmlFor="admin-password">
                Senha
              </label>

              <input
                type="password"
                id="admin-password"
                value={senha}
                onChange={(event) =>
                  setSenha(event.target.value)
                }
                placeholder="Digite sua senha"
                required
              />

            </div>

            {erro && (
              <p className="admin-login-error">
                {erro}
              </p>
            )}

            <button
              type="submit"
              className="admin-login-button"
            >
              Entrar no painel
            </button>

          </form>

          <div className="admin-login-footer">
            <p>
              Área exclusiva da administração
            </p>
          </div>

        </div>

      </div>

    </main>
  );
}

export default AdminLogin;
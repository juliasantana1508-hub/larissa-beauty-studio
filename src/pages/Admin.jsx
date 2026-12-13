import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("adminLogado"));

  function handleLogout() {
    localStorage.removeItem("adminLogado");
    navigate("/admin/login");
  }

  return (
    <main className="admin-page">

      <header className="admin-header">

        <div className="admin-brand">
          <span className="admin-brand-logo">LB</span>

          <div>
            <strong>Larissa Barbosa Studio</strong>
            <span>Painel administrativo</span>
          </div>
        </div>

        <div className="admin-user">

          <div>
            <strong>
              {admin?.nome || "Larissa Barbosa"}
            </strong>

            <span>Administradora</span>
          </div>

          <button onClick={handleLogout}>
            Sair
          </button>

        </div>

      </header>


      <div className="admin-layout">

        <aside className="admin-sidebar">

          <nav>

            <button className="active">
              Dashboard
            </button>

            <button>
              Agenda
            </button>

            <button>
              Solicitações
            </button>

            <button>
              Clientes
            </button>

            <button>
              Serviços
            </button>

          </nav>

        </aside>


        <section className="admin-content">

          <div className="admin-welcome">

            <span className="section-label">
              VISÃO GERAL
            </span>

            <h1>
              Olá, {admin?.nome || "Larissa"}!
            </h1>

            <p>
              Aqui você pode acompanhar sua agenda
              e gerenciar os atendimentos.
            </p>

          </div>


          <div className="admin-stats">

            <div className="admin-stat-card">

              <span>Hoje</span>

              <strong>5</strong>

              <p>atendimentos</p>

            </div>


            <div className="admin-stat-card">

              <span>Solicitações</span>

              <strong>3</strong>

              <p>aguardando confirmação</p>

            </div>


            <div className="admin-stat-card">

              <span>Clientes</span>

              <strong>28</strong>

              <p>cadastradas</p>

            </div>

          </div>


          <div className="admin-sections">

            <section className="admin-panel">

              <div className="admin-panel-header">

                <div>
                  <span className="section-label">
                    AGENDA
                  </span>

                  <h2>Próximos horários</h2>
                </div>

                <button>
                  Ver agenda
                </button>

              </div>


              <div className="appointment-list">

                <div className="admin-appointment">

                  <div className="appointment-time">
                    <strong>10:00</strong>
                    <span>Hoje</span>
                  </div>

                  <div className="appointment-client">
                    <strong>Maria Oliveira</strong>
                    <span>Design de Sobrancelhas</span>
                  </div>

                  <span className="status confirmed">
                    Confirmado
                  </span>

                </div>


                <div className="admin-appointment">

                  <div className="appointment-time">
                    <strong>14:00</strong>
                    <span>Hoje</span>
                  </div>

                  <div className="appointment-client">
                    <strong>Ana Souza</strong>
                    <span>Alongamento de Cílios</span>
                  </div>

                  <span className="status confirmed">
                    Confirmado
                  </span>

                </div>


                <div className="admin-appointment">

                  <div className="appointment-time">
                    <strong>16:00</strong>
                    <span>Hoje</span>
                  </div>

                  <div className="appointment-client">
                    <strong>Beatriz Santos</strong>
                    <span>Manicure</span>
                  </div>

                  <span className="status pending">
                    Pendente
                  </span>

                </div>

              </div>

            </section>


            <section className="admin-panel">

              <div className="admin-panel-header">

                <div>
                  <span className="section-label">
                    SOLICITAÇÕES
                  </span>

                  <h2>Aguardando confirmação</h2>
                </div>

              </div>


              <div className="request-item">

                <div>
                  <strong>Camila Ferreira</strong>

                  <span>
                    Design + Henna • 12/12 às 15:00
                  </span>
                </div>

                <div className="request-actions">

                  <button className="confirm-button">
                    Confirmar
                  </button>

                  <button className="reject-button">
                    Recusar
                  </button>

                </div>

              </div>


              <div className="request-item">

                <div>
                  <strong>Juliana Costa</strong>

                  <span>
                    Corte Feminino • 13/12 às 11:00
                  </span>
                </div>

                <div className="request-actions">

                  <button className="confirm-button">
                    Confirmar
                  </button>

                  <button className="reject-button">
                    Recusar
                  </button>

                </div>

              </div>

            </section>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Admin;
import { useState } from "react";
import { Link } from "react-router-dom";

const servicos = [
  {
    id: 1,
    nome: "Design de Sobrancelhas",
    categoria: "Sobrancelhas",
    preco: 35,
    duracao: 1,
  },
  {
    id: 2,
    nome: "Design + Henna",
    categoria: "Sobrancelhas",
    preco: 50,
    duracao: 1,
  },
  {
    id: 3,
    nome: "Alongamento de Cílios",
    categoria: "Cílios",
    preco: 120,
    duracao: 2,
  },
  {
    id: 4,
    nome: "Manicure",
    categoria: "Unhas",
    preco: 30,
    duracao: 1,
  },
  {
    id: 5,
    nome: "Corte Feminino",
    categoria: "Cabelos",
    preco: 60,
    duracao: 1,
  },
];

const horariosOcupados = [
  "10:00",
  "14:00",
  "15:00",
];

const horariosIndisponiveis = [
  "12:00",
  "13:00",
];

const horarios = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

function Agendamento() {
  const [servicoSelecionado, setServicoSelecionado] = useState("");
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState("");

  const servico = servicos.find(
    (item) => item.id === Number(servicoSelecionado)
  );

  function solicitarHorario() {
    if (!servico || !dataSelecionada || !horarioSelecionado) {
      alert("Preencha o serviço, a data e o horário.");
      return;
    }

    alert(
      `Solicitação enviada!\n\n${servico.nome}\n${dataSelecionada}\n${horarioSelecionado}`
    );
  }

  return (
    <main className="appointment-page">
      <div className="appointment-container">

        <Link to="/cadastro" className="back-link">
          ← Voltar
        </Link>

        <div className="appointment-header">
          <span className="section-label">
            LARISSA BARBOSA STUDIO
          </span>

          <h1>Agendamento</h1>

          <p>
            Escolha o serviço, a data e o melhor horário para você.
          </p>
        </div>

        <div className="appointment-grid">

          {/* CALENDÁRIO */}

          <section className="calendar-card">

            <div className="calendar-top">
              <button>‹</button>

              <div>
                <h2>Dezembro</h2>
                <span>2026</span>
              </div>

              <button>›</button>
            </div>

            <div className="calendar-week">
              <span>Dom</span>
              <span>Seg</span>
              <span>Ter</span>
              <span>Qua</span>
              <span>Qui</span>
              <span>Sex</span>
              <span>Sáb</span>
            </div>

            <div className="calendar-days">

              <span></span>
              <span></span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>

              <span>6</span>
              <span>7</span>

              <button
                className="today"
                onClick={() => setDataSelecionada("08/12/2026")}
              >
                8
              </button>

              <button onClick={() => setDataSelecionada("09/12/2026")}>
                9
              </button>

              <button onClick={() => setDataSelecionada("10/12/2026")}>
                10
              </button>

              <button onClick={() => setDataSelecionada("11/12/2026")}>
                11
              </button>

              <button onClick={() => setDataSelecionada("12/12/2026")}>
                12
              </button>

              <button onClick={() => setDataSelecionada("13/12/2026")}>
                13
              </button>

              <button onClick={() => setDataSelecionada("14/12/2026")}>
                14
              </button>

              <button onClick={() => setDataSelecionada("15/12/2026")}>
                15
              </button>

              <button onClick={() => setDataSelecionada("16/12/2026")}>
                16
              </button>

              <button onClick={() => setDataSelecionada("17/12/2026")}>
                17
              </button>

              <button onClick={() => setDataSelecionada("18/12/2026")}>
                18
              </button>

              <button onClick={() => setDataSelecionada("19/12/2026")}>
                19
              </button>

              <button onClick={() => setDataSelecionada("20/12/2026")}>
                20
              </button>

              <button onClick={() => setDataSelecionada("21/12/2026")}>
                21
              </button>

              <button onClick={() => setDataSelecionada("22/12/2026")}>
                22
              </button>

              <button onClick={() => setDataSelecionada("23/12/2026")}>
                23
              </button>

              <button onClick={() => setDataSelecionada("24/12/2026")}>
                24
              </button>

              <button onClick={() => setDataSelecionada("25/12/2026")}>
                25
              </button>

              <button onClick={() => setDataSelecionada("26/12/2026")}>
                26
              </button>

              <button onClick={() => setDataSelecionada("27/12/2026")}>
                27
              </button>

              <button onClick={() => setDataSelecionada("28/12/2026")}>
                28
              </button>

              <button onClick={() => setDataSelecionada("29/12/2026")}>
                29
              </button>

              <button onClick={() => setDataSelecionada("30/12/2026")}>
                30
              </button>

              <button onClick={() => setDataSelecionada("31/12/2026")}>
                31
              </button>

            </div>

            <div className="calendar-legend">
              <span>
                <i className="available"></i>
                Disponível
              </span>

              <span>
                <i className="busy"></i>
                Ocupado
              </span>

              <span>
                <i className="unavailable"></i>
                Sem horário
              </span>
            </div>

          </section>


          {/* SOLICITAÇÃO */}

          <section className="request-card">

            <div className="request-header">
              <span className="section-label">
                AGENDAR
              </span>

              <h2>Sua solicitação</h2>

              <p>
                Informe os dados do atendimento.
              </p>
            </div>


            <div className="form-group">

              <label htmlFor="service">
                Serviço
              </label>

              <select
                id="service"
                value={servicoSelecionado}
                onChange={(event) =>
                  setServicoSelecionado(event.target.value)
                }
              >
                <option value="">
                  Escolha o serviço
                </option>

                {servicos.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nome} — R$ {item.preco},00
                  </option>
                ))}
              </select>

            </div>


            <div className="selection-info">

              <div>
                <span>Data</span>

                <strong>
                  {dataSelecionada || "Selecione uma data"}
                </strong>
              </div>

            </div>


            <div className="form-group">

              <label>Horário</label>

              <div className="time-grid">

                {horarios.map((horario) => {

                  const ocupado =
                    horariosOcupados.includes(horario);

                  const indisponivel =
                    horariosIndisponiveis.includes(horario);

                  const disabled =
                    ocupado || indisponivel;

                  return (
                    <button
                      key={horario}
                      type="button"
                      disabled={disabled}
                      className={`
                        time-button
                        ${ocupado ? "occupied" : ""}
                        ${indisponivel ? "unavailable" : ""}
                        ${
                          horarioSelecionado === horario
                            ? "selected"
                            : ""
                        }
                      `}
                      onClick={() =>
                        setHorarioSelecionado(horario)
                      }
                    >
                      {horario}
                    </button>
                  );
                })}

              </div>

            </div>


            {servico && (
              <div className="appointment-summary">

                <span className="section-label">
                  RESUMO
                </span>

                <h3>{servico.nome}</h3>

                <p>
                  {servico.categoria}
                </p>

                <div className="summary-details">
                  <span>
                    R$ {servico.preco},00
                  </span>

                  <span>
                    {servico.duracao}h
                  </span>
                </div>

              </div>
            )}


            <button
              className="request-button"
              onClick={solicitarHorario}
            >
              Solicitar horário
            </button>

            <p className="request-note">
              Seu horário ficará pendente até a confirmação
              da profissional.
            </p>

          </section>

        </div>

      </div>
    </main>
  );
}

export default Agendamento;
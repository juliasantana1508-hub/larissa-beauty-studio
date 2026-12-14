import { Link } from "react-router-dom";

function Contact() {
  return (
    <section className="contact" id="contato">

      <div className="contact-content">

        <p className="section-label">
          ENTRE EM CONTATO
        </p>

        <h2>
          Cuidando de você
          <br />
          em cada detalhe. ♡
        </h2>

        <p>
          Ficou com alguma dúvida ou quer agendar seu horário?
          Entre em contato conosco.
        </p>

         <div className="contact-links">

          <a
            href="https://wa.me/5511952171588"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <a
            href="https://www.instagram.com/larissabarbosastudio/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <span>
            São Paulo - SP
          </span>

        </div>

        <Link to="/cadastro" className="contact-button">
          Agendar horário
        </Link>

      </div>

    </section>
  );
}

export default Contact;
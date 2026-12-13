import { Link } from "react-router-dom";

function ServiceCard({ service }) {
  return (
    <article className="service-card">

      <div className="service-image">
        <span>{service.category}</span>
      </div>

      <div className="service-info">

        <h3>{service.name}</h3>

        <p>{service.description}</p>

        <strong>{service.price}</strong>

        <Link to="/cadastro" className="service-button">
          Agendar
        </Link>

      </div>

    </article>
  );
}

export default ServiceCard;
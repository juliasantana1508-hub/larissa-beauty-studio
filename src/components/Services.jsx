import { useState } from "react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    id: 1,
    category: "Cabelos",
    name: "Escova",
    description: "Finalização e modelagem dos cabelos.",
    price: "A partir de R$ 45,00",
  },

  {
    id: 2,
    category: "Cabelos",
    name: "Hidratação + Escova",
    description: "Cuidado e tratamento para os fios.",
    price: "A partir de R$ 80,00",
  },

  {
    id: 3,
    category: "Unhas",
    name: "Manicure",
    description: "Cuidado e acabamento para suas unhas.",
    price: "R$ 35,00",
  },

  {
    id: 4,
    category: "Unhas",
    name: "Pedicure",
    description: "Cuidados completos para os pés.",
    price: "R$ 45,00",
  },

  {
    id: 5,
    category: "Cílios",
    name: "Clássico Fio a Fio",
    description: "Aplicação para realçar o olhar.",
    price: "R$ 120,00",
  },

  {
    id: 6,
    category: "Cílios",
    name: "Volume Brasileiro",
    description: "Volume e definição para os cílios.",
    price: "R$ 140,00",
  },

  {
    id: 7,
    category: "Sobrancelhas",
    name: "Navalha",
    description: "Modelagem e definição das sobrancelhas.",
    price: "R$ 20,00",
  },

  {
    id: 8,
    category: "Sobrancelhas",
    name: "Henna",
    description: "Definição e preenchimento das sobrancelhas.",
    price: "R$ 40,00",
  },
];

function Services() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = [
    "Todos",
    "Cabelos",
    "Unhas",
    "Cílios",
    "Sobrancelhas",
  ];

  const filteredServices =
    selectedCategory === "Todos"
      ? services
      : services.filter(
          (service) => service.category === selectedCategory
        );

  return (
    <section className="services" id="servicos">

      <div className="section-heading">

        <p>PROCEDIMENTOS</p>

        <h2>
          Cuidados pensados
          <br />
          para você
        </h2>

        <span>
          Escolha uma categoria para conhecer nossos serviços.
        </span>

      </div>

      <div className="service-filters">

        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "filter active"
                : "filter"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      <div className="services-carousel">

        {filteredServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}

      </div>

    </section>
  );
}

export default Services;
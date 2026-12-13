function About() {
  return (
    <section className="about" id="sobre">

      <div className="about-image">
        <img
          src="/src/assets/larissa.png"
          alt="Larissa Barbosa"
        />
      </div>

      <div className="about-content">

        <p className="section-label">
          SOBRE MIM
        </p>

        <h2>
          Para nos conhecermos
          <br />
          um pouco
        </h2>

        <p>
          Olá, meu nome é <strong>Larissa Barbosa</strong> e sou
          apaixonada por transformar a sua beleza e ser única.
        </p>

        <p>
          Sou formada há 5 anos, sempre buscando unir técnica,
          delicadeza e estilo em cada atendimento.
        </p>

        <p>
          Sou proprietária do Studio, um espaço criado com carinho
          para oferecer bem-estar, beleza e autoestima às minhas
          clientes.
        </p>

        <blockquote>
          “Beleza é se sentir bem por dentro e por fora.”
        </blockquote>

      </div>

    </section>
  );
}

export default About;
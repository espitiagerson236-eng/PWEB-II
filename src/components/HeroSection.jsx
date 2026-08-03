import './HeroSection.css';

function HeroSection() {
  const datosHero = {
    titulo: "Impulsa tu carrera en desarrollo de software con SkillUp",
    subtitulo: "Aprende con rutas claras, proyectos reales y las habilidades más demandadas por el mercado laboral tech.",
    textoBoton: "Explorar Rutas Tech"
  };

  return (
    <section className="hero">
      <h2>{datosHero.titulo}</h2>
      <p>{datosHero.subtitulo}</p>
      <button className="btn-hero">{datosHero.textoBoton}</button>
    </section>
  );
}

export default HeroSection;
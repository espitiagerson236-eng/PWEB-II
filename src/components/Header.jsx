import logo from '../assets/logo.svg';
import './Header.css';

function Header() {
  const nombreProyecto = "SkillUp";

  return (
    <header className="header">
      <div className="logo-box">
        <img src={logo} alt="Logo SkillUp" className="logo" />
        <h1>{nombreProyecto}</h1>
      </div>
      <nav className="nav">
        <a href="#inicio">Inicio</a>
        <a href="#rutas">Rutas de Aprendizaje</a>
        <a href="#cursos">Cursos de Software</a>
      </nav>
    </header>
  );
}

export default Header;
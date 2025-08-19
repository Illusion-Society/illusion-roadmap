import './navbar.css';

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">
        <div className="title-name">ILLUSION ROADMAPS</div>
        <div className="tagline">Diversos guias de aprendizado na área de tecnologia</div>
      </div>

      <div className="nav-links">
        <a href="#">Roadmaps</a>
        <a href="#">Comunidade</a>
        <a href="#">Desenvolvedores</a>
      </div>

      <div className="nav-actions">
        <button className="hero-button">
          Cadastre-se
        </button>
        <button className="login-button">

          Acessar minha conta
        </button>
      </div>
    </div>
  );
}

export default Navbar;
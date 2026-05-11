import "../styles/header.css";
function Header({ toggleTheme, darkMode }) {

  return (

    <header className="header">

      <h1>
        Gestor de Prácticas de Laboratorio
      </h1>

      <button
        className="theme-btn"
        onClick={toggleTheme}
      >

        {
          darkMode
            ? "☀️ Modo Claro"
            : "🌙 Modo Oscuro"
        }

      </button>

    </header>
  );
}

export default Header;
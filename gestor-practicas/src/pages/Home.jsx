import { useEffect, useState } from "react";
import Chat from "../components/Chat";
import Header from "../components/Header";
import PracticeForm from "../components/PracticeForm";
import PracticeList from "../components/PracticeList";
import Modal from "../components/Modal";

function Home() {

  const [practices, setPractices] = useState(() => {

    const savedPractices = localStorage.getItem("practices");

    return savedPractices
      ? JSON.parse(savedPractices)
      : [];
  });

  const [mostrarModal, setMostrarModal] = useState(false);

  const [practiceEditando, setPracticeEditando] = useState(null);

  const [toast, setToast] = useState("");

  const [darkMode, setDarkMode] = useState(true);

  const agregarPractica = (practiceNueva) => {

    if (practiceNueva.id) {

      const nuevasPracticas = practices.map((practice) =>

        practice.id === practiceNueva.id
          ? practiceNueva
          : practice
      );

      setPractices(nuevasPracticas);

    } else {

      setPractices([
        ...practices,
        {
          ...practiceNueva,
          id: Date.now()
        }
      ]);
    }

    setPracticeEditando(null);

    setMostrarModal(true);

    setToast("Práctica guardada correctamente");

    setTimeout(() => {

      setToast("");

    }, 3000);
  };

  const cerrarModal = () => {

    setMostrarModal(false);
  };

  const eliminarPractica = (id) => {

    const confirmar = window.confirm(
      "¿Deseas eliminar esta práctica?"
    );

    if (!confirmar) return;

    const nuevasPracticas = practices.filter(
      (practice) => practice.id !== id
    );

    setPractices(nuevasPracticas);
  };

  const editarPractica = (practice) => {

    setPracticeEditando(practice);
  };

  const toggleTheme = () => {

    setDarkMode(!darkMode);
  };

  useEffect(() => {

    localStorage.setItem(
      "practices",
      JSON.stringify(practices)
    );

  }, [practices]);

  return (

    <div className={darkMode ? "dark" : "light"}>

      <div className="container">

        <Header
          toggleTheme={toggleTheme}
          darkMode={darkMode}
        />

        <PracticeForm
          onAgregar={agregarPractica}
          practiceEditando={practiceEditando}
        />

        <PracticeList
          practices={practices}
          onEliminar={eliminarPractica}
          onEditar={editarPractica}
          
        />
<Chat />
        {
          mostrarModal && (

            <Modal
              mensaje="La práctica fue registrada correctamente"
              onCerrar={cerrarModal}
            />

          )
        }

        {
          toast &&
          <div className="toast">
            {toast}
          </div>
        }

      </div>

    </div>
  );
}

export default Home;
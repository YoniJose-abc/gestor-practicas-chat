import { useState } from "react";
import "../styles/form.css";
function PracticeForm({
  onAgregar,
  practiceEditando
}) {
const initialState = {
  nombre: "",
  tema: "",
  objetivo: "",
  herramientas: "",
  evidencia: "",
  fecha: "",
  dificultad: ""
};

const [formData, setFormData] = useState(
  practiceEditando || initialState
);

  const [error, setError] = useState("");



  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };
if (
  practiceEditando &&
  practiceEditando.id !== formData.id
) {

  setFormData(practiceEditando);
}
  const manejarEnvio = (e) => {

    e.preventDefault();

    if (
      formData.nombre.trim() === "" ||
      formData.tema.trim() === "" ||
      formData.objetivo.trim() === "" ||
      formData.herramientas.trim() === "" ||
      formData.evidencia.trim() === "" ||
      formData.fecha.trim() === "" ||
      formData.dificultad.trim() === ""
    ) {

      setError("Todos los campos son obligatorios");
      return;
    }

    onAgregar(formData);

    setError("");

   setFormData(initialState);
  };

  return (

    <form
      className="formulario"
      onSubmit={manejarEnvio}
    >

      <div className="input-group">

        <label>
          Nombre de la práctica
        </label>

        <input
          type="text"
          name="nombre"
          placeholder="Ingrese nombre"
          value={formData.nombre}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Tema
        </label>

        <input
          type="text"
          name="tema"
          placeholder="Ingrese tema"
          value={formData.tema}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Objetivo
        </label>

        <textarea
          name="objetivo"
          placeholder="Ingrese objetivo"
          value={formData.objetivo}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Herramientas requeridas
        </label>

        <input
          type="text"
          name="herramientas"
          placeholder="VS Code, GitHub, Postman"
          value={formData.herramientas}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Evidencia esperada
        </label>

        <input
          type="text"
          name="evidencia"
          placeholder="Ingrese evidencia"
          value={formData.evidencia}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Fecha de realización
        </label>

        <input
          type="date"
          name="fecha"
          value={formData.fecha}
          onChange={handleChange}
        />

      </div>

      <div className="input-group">

        <label>
          Nivel de dificultad
        </label>

        <select
          name="dificultad"
          value={formData.dificultad}
          onChange={handleChange}
        >

          <option value="">
            Seleccione dificultad
          </option>

          <option value="Básico">
            Básico
          </option>

          <option value="Intermedio">
            Intermedio
          </option>

          <option value="Avanzado">
            Avanzado
          </option>

        </select>

      </div>

      <button type="submit">

        {
          practiceEditando
            ? "Guardar cambios"
            : "Registrar práctica"
        }

      </button>

      {
        error &&
        <p className="error">
          {error}
        </p>
      }

    </form>
  );
}

export default PracticeForm;
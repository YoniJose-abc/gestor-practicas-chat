import ResourceTag from "./ResourceTag";
import {
  FaTrash,
  FaEdit,
  FaCalendarAlt,
  FaTools
} from "react-icons/fa";
import "../styles/card.css";
function PracticeCard({ practice, onEliminar, onEditar }) {

  return (

    <div className="card">

      <h2>
        {practice.nombre}
      </h2>

      <p>
        <strong>Tema:</strong> {practice.tema}
      </p>

      <p>
        <strong>Objetivo:</strong> {practice.objetivo}
      </p>

      <p>
        <strong>Evidencia:</strong> {practice.evidencia}
      </p>

      <p>
  <FaCalendarAlt />
  <strong> Fecha:</strong> {practice.fecha}
</p>

      <p>

  <strong>Dificultad:</strong>

  <span className={`badge ${practice.dificultad}`}>
    {practice.dificultad}
  </span>

</p>

      <div>

        <strong>
  <FaTools />
  Herramientas:
</strong>

        <ResourceTag
          herramientas={practice.herramientas}
        />

      </div>

      <div className="buttons">
<button
  className="edit-btn"
  onClick={() => onEditar(practice)}
>
  <FaEdit />
  Editar
</button>

<button
  className="delete-btn"
  onClick={() => onEliminar(practice.id)}
>
  <FaTrash />
  Eliminar
</button>

      </div>

    </div>
  );
}

export default PracticeCard;
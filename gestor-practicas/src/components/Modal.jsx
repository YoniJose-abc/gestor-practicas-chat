function Modal({ mensaje, onCerrar }) {

  return (

    <div className="modal-overlay">

      <div className="modal">

        <h2>
          Registro exitoso
        </h2>

        <p>
          {mensaje}
        </p>

        <button onClick={onCerrar}>
          Cerrar
        </button>

      </div>

    </div>
  );
}

export default Modal;
function ResourceTag({ herramientas }) {

  const listaHerramientas = herramientas.split(",");

  return (

    <div className="tags-container">

      {
        listaHerramientas.map((herramienta, index) => (

          <span
            key={index}
            className="tag"
          >
            {herramienta}
          </span>

        ))
      }

    </div>
  );
}

export default ResourceTag;
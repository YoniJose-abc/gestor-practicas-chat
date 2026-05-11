import PracticeCard from "./PracticeCard";

function PracticeList({
  practices,
  onEliminar,
  onEditar
}) {

  return (

    <div className="practice-list">

      {
        practices.map((practice) => (

          <PracticeCard
            key={practice.id}
            practice={practice}
            onEliminar={onEliminar}
            onEditar={onEditar}
          />

        ))
      }

    </div>
  );
}

export default PracticeList;
const Card = ({ item, handleEdit, handleDelete }) => {
  return (
    <div className="card">
      <h2>{item.cancion}</h2>

      <p>
        <strong>Cantante:</strong> {item.cantante}
      </p>

      <p>
        <strong>Nacionalidad:</strong>{" "}
        {item.nacionalidad}
      </p>

      <div className="buttons">
        <button
          className="edit"
          onClick={() => handleEdit(item)}
        >
          Editar
        </button>

        <button
          className="delete"
          onClick={() => handleDelete(item.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default Card;
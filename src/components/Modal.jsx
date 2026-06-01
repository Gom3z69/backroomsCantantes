const Modal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{title}</h2>

        <p>{message}</p>

        <div className="modal-buttons">
          <button className="cancel" onClick={onClose}>
            Cancelar
          </button>

          <button
            className="confirm"
            onClick={onConfirm}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
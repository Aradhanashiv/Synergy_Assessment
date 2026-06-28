const SuccessAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="flex items-center justify-between bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4">
      <span>{message}</span>

      <button
        onClick={onClose}
        className="font-bold text-xl hover:text-green-900"
      >
        ×
      </button>
    </div>
  );
};

export default SuccessAlert;
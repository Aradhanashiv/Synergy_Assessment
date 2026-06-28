const ErrorAlert = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="flex items-center justify-between bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
      <span>{message}</span>

      <button
        onClick={onClose}
        className="font-bold text-xl hover:text-red-900"
      >
        ×
      </button>
    </div>
  );
};

export default ErrorAlert;
// Caja de error con mensaje y botón opcional de reintento.
import { AlertCircle } from 'lucide-react';

export function ErrorBox({ message, retry }) {
  return (
    <div className="error" role="alert">
      <AlertCircle size={19} />
      <span>{message}</span>
      {retry && <button onClick={retry}>Reintentar</button>}
    </div>
  );
}

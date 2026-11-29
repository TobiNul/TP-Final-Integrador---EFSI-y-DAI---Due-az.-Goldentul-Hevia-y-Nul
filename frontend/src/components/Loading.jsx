// Indicador de carga a pantalla completa de sección.
import { LoaderCircle } from 'lucide-react';

export function Loading() {
  return (
    <div className="empty" role="status">
      <LoaderCircle className="spin" />
      <p>Cargando tu próximo universo…</p>
    </div>
  );
}

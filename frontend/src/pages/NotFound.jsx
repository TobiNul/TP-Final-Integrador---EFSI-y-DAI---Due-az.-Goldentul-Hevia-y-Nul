// Página para rutas inexistentes (404).
import { Empty } from '../components';

export default function NotFound() {
  return (
    <Empty
      title="Esta aventura todavía no existe"
      text="Volvé a explorar el catálogo para encontrar tu camino."
    />
  );
}

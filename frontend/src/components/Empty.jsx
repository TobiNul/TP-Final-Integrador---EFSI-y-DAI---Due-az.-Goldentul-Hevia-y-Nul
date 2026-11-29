// Estado vacío con título, texto y acceso opcional al buscador.
import { Link } from 'react-router-dom';
import { Gamepad2, Search } from 'lucide-react';

export function Empty({
  title = 'Todavía no hay juegos por acá',
  text = 'Explorá el catálogo y empezá tu colección.',
  action = true,
}) {
  return (
    <div className="empty">
      <Gamepad2 size={42} />
      <h3>{title}</h3>
      <p>{text}</p>
      {action && (
        <Link className="button primary" to="/explorar">
          <Search size={16} />
          Explorar juegos
        </Link>
      )}
    </div>
  );
}

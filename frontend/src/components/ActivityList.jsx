// Lista de actividad reciente del usuario, con un texto legible por cada tipo de evento.
import { Gamepad2 } from 'lucide-react';

const labels = {
  juego_agregado: 'Agregaste un juego a tu biblioteca',
  juego_actualizado: 'Actualizaste un juego',
  juego_quitado: 'Quitaste un juego',
  coleccion_creada: 'Creaste una colección',
  coleccion_editada: 'Editaste una colección',
  coleccion_borrada: 'Borraste una colección',
  juego_agregado_coleccion: 'Agregaste un juego a una colección',
  juego_quitado_coleccion: 'Quitaste un juego de una colección',
};

export function ActivityList({ items, limit = 10 }) {
  return items.length ? (
    <div className="activity-list">
      {items.slice(0, limit).map((a) => (
        <div className="activity-item" key={a.idActividad}>
          <span className="activity-icon">
            <Gamepad2 size={17} />
          </span>
          <div>
            <strong>{a.detalle.titulo || a.detalle.nombre || 'Tu colección'}</strong>
            <p>{labels[a.tipo] || 'Actividad registrada'}</p>
          </div>
          <time>
            {new Date(a.fecha).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })}
          </time>
        </div>
      ))}
    </div>
  ) : (
    <p className="muted">Tu historia empieza con el primer juego.</p>
  );
}

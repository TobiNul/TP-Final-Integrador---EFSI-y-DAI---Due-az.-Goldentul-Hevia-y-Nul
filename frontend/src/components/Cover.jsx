// Portada de un juego; si no hay imagen muestra un placeholder con un gamepad.
import { Gamepad2 } from 'lucide-react';

export function Cover({ src, title, className = '' }) {
  return src ? (
    <img
      className={className}
      src={src}
      alt={title}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.visibility = 'hidden';
      }}
    />
  ) : (
    <div className={'cover-placeholder ' + className}>
      <Gamepad2 size={36} />
    </div>
  );
}

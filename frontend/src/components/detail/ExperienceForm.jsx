// Experiencia personal con un juego.
// La puntuación se guarda al tocarla; la reseña muestra "Guardar" si cambió.
// onSave recibe únicamente los campos que cambian.
import { useState } from 'react';
import { Star } from 'lucide-react';

export function ExperienceForm({ entry, busy, onSave }) {
  const [review, setReview] = useState(entry.resena || ''),
    [hover, setHover] = useState(0);

  const dirty = review !== (entry.resena || ''),
    shown = hover || entry.puntuacion || 0;

  function submit(e) {
    e.preventDefault();
    onSave({ resena: review });
  }

  return (
    <form className="experience" onSubmit={submit}>
      <div className="experience-row">
        <span className="experience-label">Puntuación</span>
        <div className="star-picker" onMouseLeave={() => setHover(0)}>
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={n <= shown ? 'on' : ''}
              disabled={busy}
              aria-label={n + ' de 10'}
              onMouseEnter={() => setHover(n)}
              // Tocar la puntuación actual la borra.
              onClick={() => onSave({ puntuacion: entry.puntuacion === n ? null : n })}
            >
              <Star size={16} />
            </button>
          ))}
        </div>
        <span className="star-value">{shown ? shown + '/10' : '—'}</span>
      </div>

      <textarea
        aria-label="Tu reseña"
        maxLength={5000}
        rows={3}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Escribí tu reseña…"
      />

      {dirty && (
        <div className="experience-actions">
          <button
            type="button"
            className="button subtle"
            onClick={() => setReview(entry.resena || '')}
          >
            Descartar
          </button>
          <button className="button primary" disabled={busy}>
            Guardar
          </button>
        </div>
      )}
    </form>
  );
}

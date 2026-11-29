// Formulario de la experiencia personal con un juego: estado, puntuación, horas, favorito y reseña.
// onSave recibe los datos listos para enviar al backend.
import { Heart } from 'lucide-react';
import { states } from '../../constants';

export function ExperienceForm({ entry, busy, onSave }) {
  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    onSave({
      estado: f.get('estado'),
      esFavorito: f.get('favorite') === 'on',
      puntuacion: f.get('rating') ? Number(f.get('rating')) : null,
      resena: f.get('review'),
      horas: Number(f.get('hours')),
    });
  }

  return (
    <form
      // La key remonta el formulario cuando cambian los datos guardados, para refrescar los defaultValue.
      key={
        entry.id +
        '-' +
        entry.estado +
        '-' +
        entry.puntuacion +
        '-' +
        entry.esFavorito +
        '-' +
        entry.resena +
        '-' +
        entry.horas
      }
      onSubmit={submit}
    >
      <label>
        Estado
        <select name="estado" defaultValue={entry.estado}>
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          Tu puntuación
          <select name="rating" defaultValue={entry.puntuacion || ''}>
            <option value="">Sin puntuar</option>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} / 10
              </option>
            ))}
          </select>
        </label>
        <label>
          Horas jugadas
          <input
            name="hours"
            type="number"
            min="0"
            max="999999"
            step=".1"
            defaultValue={entry.horas}
          />
        </label>
      </div>
      <label className="checkbox">
        <input type="checkbox" name="favorite" defaultChecked={entry.esFavorito} />
        <Heart size={16} />
        Es uno de mis favoritos
      </label>
      <label>
        Tu reseña
        <textarea
          name="review"
          maxLength={5000}
          rows={4}
          defaultValue={entry.resena}
          placeholder="¿Qué te pareció esta aventura?"
        />
      </label>
      <button className="button primary full" disabled={busy}>
        Guardar experiencia
      </button>
    </form>
  );
}

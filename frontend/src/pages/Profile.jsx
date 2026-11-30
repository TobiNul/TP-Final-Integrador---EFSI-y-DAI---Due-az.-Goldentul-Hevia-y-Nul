// Perfil del usuario: datos personales, edición del perfil, resumen, favoritos y actividad.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pencil, UserRound, Gamepad2, Heart, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { personalService } from '../services/personalService';
import { useLoad } from '../hooks/useLoad';
import { useAction } from '../hooks/useAction';
import {
  PageTitle,
  ErrorBox,
  Loading,
  GameGrid,
  SectionTitle,
  ActivityList,
  ProfileForm,
} from '../components';

async function load() {
  const library = await personalService.library();
  const activity = await personalService.activity();
  const stats = await personalService.stats();
  return [library, activity, stats];
}

export default function Profile() {
  const navigate = useNavigate();
  const { user, update, logout } = useAuth(),
    { data, error, loading, reload } = useLoad(load),
    [editing, setEditing] = useState(false),
    { busy, error: message, run } = useAction();
  const [games = [], activity = [], stats = {}] = data || [];

  const save = (values) => run(() => update(values), { onSuccess: () => setEditing(false) });

  const exit = () => run(logout, { onSuccess: () => navigate('/login') });

  return (
    <>
      <PageTitle title="Mi perfil" description="El jugador detrás de cada aventura." />
      <section className="profile-banner">
        <span className="profile-avatar">
          {user.fotoPerfil ? (
            <img src={user.fotoPerfil} alt={user.username} />
          ) : (
            <UserRound size={42} />
          )}
        </span>
        <div>
          <span className="eyebrow">MIEMBRO DE LA REPUBLIC</span>
          <h2>{user.nombreCompleto || user.username}</h2>
          <span className="muted">@{user.username}</span>
          <p>{user.biografia || 'Tu historia está por escribirse.'}</p>
          <div className="tags">
            {user.preferencias.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <button className="button primary" onClick={() => setEditing(!editing)}>
          <Pencil size={15} />
          Editar perfil
        </button>
      </section>
      {message && <ErrorBox message={message} />}{' '}
      {editing && (
        <ProfileForm
          user={user}
          busy={busy}
          onSubmit={save}
          onCancel={() => setEditing(false)}
        />
      )}
      {error ? (
        <ErrorBox message={error} retry={reload} />
      ) : loading ? (
        <Loading />
      ) : (
        <>
          <div className="profile-numbers">
            {[
              [Gamepad2, stats.total, 'juegos'],
              [Heart, stats.favorites, 'favoritos'],
              [Trophy, stats.completed, 'completados'],
            ].map(([Icon, n, label]) => (
              <div key={label}>
                <Icon size={20} />
                <strong>{n}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <SectionTitle title="Juegos que me definen" to="/favoritos" />
          <GameGrid games={games.filter((g) => g.esFavorito).slice(0, 6)} />
          <section className="panel profile-activity">
            <SectionTitle title="Mi historia reciente" to="/actividad" />
            <ActivityList items={activity} limit={5} />
          </section>
          <Link className="button" to="/estadisticas">
            Ver todas mis estadísticas ↗
          </Link>
          <button className="button" style={{ marginLeft: 12 }} disabled={busy} onClick={exit}>
            Cerrar sesión
          </button>
        </>
      )}
    </>
  );
}

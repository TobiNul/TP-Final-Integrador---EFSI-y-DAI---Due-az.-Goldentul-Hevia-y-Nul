// Título de sección con link opcional ("Ver todos") a la derecha.
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function SectionTitle({ title, to, label = 'Ver todos' }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {to && (
        <Link to={to}>
          {label}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

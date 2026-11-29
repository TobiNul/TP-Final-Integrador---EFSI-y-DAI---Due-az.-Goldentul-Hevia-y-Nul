// Encabezado de página: eyebrow, título, descripción y acciones a la derecha (children).
export function PageTitle({ eyebrow = 'TU UNIVERSO GAMER', title, description, children }) {
  return (
    <div className="page-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title}
          <span className="accent">.</span>
        </h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}

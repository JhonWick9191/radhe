import './SevaCard.css';

export default function SevaCard({ label, title, description }) {
  return (
    <article className="seva-card">
      <div className="seva-card-body">
        {label && <span className="seva-card-label">{label}</span>}
        <h3 className="seva-card-title">{title}</h3>
        <div className="seva-card-rule" aria-hidden="true" />
        <p className="seva-card-text">{description}</p>
      </div>
    </article>
  );
}

import './PageHeader.css';

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="page-header-band">
      <div className="site-container page-header-inner">
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
        <h1 className="page-header-title">{title}</h1>
        <div className="section-rule" aria-hidden="true" />
        {description && <p className="page-header-desc readable-prose">{description}</p>}
      </div>
    </section>
  );
}

import type { HTMLAttributes, ReactNode } from "react";

type BadgeTone = "neutral" | "success" | "warning" | "error";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: BadgeTone }) {
  return <span className={`badge badge--${tone}`}><span aria-hidden="true" className="badge__dot" />{children}</span>;
}

export function Card({ children, className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <article className={`card ${className}`.trim()} {...props}>{children}</article>;
}

export function Container({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`container ${className}`.trim()} {...props}>{children}</div>;
}

export function Divider({ className = "" }: { className?: string }) {
  return <hr className={`divider ${className}`.trim()} />;
}

export function SectionHeading({ eyebrow, id, title, description }: { eyebrow?: string; id?: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}

export function TextLink({ children, href, className = "" }: { children: ReactNode; href: string; className?: string }) {
  return <a className={`text-link ${className}`.trim()} href={href}>{children}</a>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>{items.map((item, index) => <li key={`${item.label}-${index}`}>
        {item.href && index < items.length - 1 ? <a href={item.href}>{item.label}</a> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}
      </li>)}</ol>
    </nav>
  );
}

export function LoadingIndicator({ label = "Loading" }: { label?: string }) {
  return <span aria-label={label} className="loading-indicator" role="status"><span /><span /><span /></span>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="state-card state-card--empty"><span aria-hidden="true" className="state-card__mark">—</span><h3>{title}</h3><p>{description}</p></div>;
}

export function ErrorState({ title, description }: { title: string; description: string }) {
  return <div className="state-card state-card--error" role="alert"><span aria-hidden="true" className="state-card__mark">!</span><h3>{title}</h3><p>{description}</p></div>;
}

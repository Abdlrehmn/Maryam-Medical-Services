import { categories } from "@/features/catalog/catalog-data";

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="mx-marquee__row">
      {categories.map((category) => (
        <li key={category.slug}>
          <span>{category.name}</span>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function MarqueeStrip() {
  return (
    <section aria-label="Equipment categories" className="mx-marquee">
      <div className="mx-marquee__track">
        <MarqueeRow />
        <MarqueeRow hidden />
      </div>
    </section>
  );
}

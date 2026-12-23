export default function TechList({ items, className = "" }) {
  return (
    <ul aria-label="Technologies" className={`flex flex-wrap gap-x-5 gap-y-1 text-body-sm text-ink-subtle ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

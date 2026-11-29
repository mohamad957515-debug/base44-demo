export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
      <div className="marquee__track">
        {row.map((item, index) => (
          <span className="marquee__item" key={`b-${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

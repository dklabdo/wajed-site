export default function PartnerFaq({ items }: { items: [string, string][] }) {
  return (
    <div className="pfaq">
      {items.map(([q, a]) => (
        <details key={q}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}

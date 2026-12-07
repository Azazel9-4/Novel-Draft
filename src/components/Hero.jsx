export default function Hero({ title, label }) {
  return (
    <section className="hero">
      <div className="moon" aria-hidden="true" />
      <div className="fog" aria-hidden="true" />
      <div>
        <h1>{title}</h1>
        <p>{label}</p>
      </div>
    </section>
  );
}

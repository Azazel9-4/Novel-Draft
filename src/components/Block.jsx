import Sfx from "./Sfx";
import Choices from "./Choices";

// Renders one story block. Add new block types here.
export default function Block({ b }) {
  switch (b.t) {
    case "stamp":
      return (
        <h2 className="stamp">
          {b.text}
          {b.sub && <small>{b.sub}</small>}
        </h2>
      );
    case "p":
      return <p className={b.cls}>{b.text}</p>;
    case "sfx":
      return <Sfx text={b.text} cls={b.cls} />;
    case "art":
      return (
        <figure className="art" aria-label={b.label}>
          <i />
          <b />
          <figcaption>Scene art goes here</figcaption>
        </figure>
      );
    case "card":
      return (
        <div className="card">
          <small>{b.label}</small>
          <h3>{b.title}</h3>
          {b.body && <p>{b.body}</p>}
        </div>
      );
    case "choices":
      return <Choices title={b.title} options={b.options} />;
    case "end":
      return <p className="end">{b.text}</p>;
    default:
      return null;
  }
}

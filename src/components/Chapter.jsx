import Block from "./Block";

export default function Chapter({ chapter, stretchRef }) {
  return chapter.sections.map((s, i) => {
    if (s.type === "cut") {
      return (
        <div key={i} className="cut" role="separator">
          <span>{s.text}</span>
        </div>
      );
    }
    if (s.type === "stretch") {
      return (
        <section key={i} className="stretch" ref={stretchRef}>
          <div className="col">
            {s.blocks.map((b, j) => <Block key={j} b={b} />)}
          </div>
          <div className="exit" aria-hidden="true"><span /></div>
        </section>
      );
    }
    return (
      <section key={i} className={`scene ${s.mood}`}>
        <div className="col">
          {s.blocks.map((b, j) => <Block key={j} b={b} />)}
        </div>
      </section>
    );
  });
}

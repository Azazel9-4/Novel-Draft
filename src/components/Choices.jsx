import { useState } from "react";

export default function Choices({ title, options }) {
  const [result, setResult] = useState("");
  return (
    <div className="choices">
      <h3>{title}</h3>
      {options.map((o) => (
        <button key={o.label} type="button" onClick={() => setResult(o.result)}>
          {o.label}
        </button>
      ))}
      <output aria-live="polite">{result}</output>
    </div>
  );
}

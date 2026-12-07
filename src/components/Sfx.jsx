import { useEffect, useRef, useState } from "react";

// Sound-effect line: plays its "hit" animation once when scrolled into view.
export default function Sfx({ text, cls = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} className={`sfx ${cls} ${seen ? "in" : ""}`}>
      {text}
    </p>
  );
}

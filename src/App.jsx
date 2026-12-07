import { useEffect, useRef } from "react";
import useStored from "./hooks/useStored";
import useScrollEffects from "./hooks/useScrollEffects";
import Bar from "./components/Bar";
import Notice from "./components/Notice";
import Hero from "./components/Hero";
import Chapter from "./components/Chapter";
import chapter1 from "./data/chapter1";

const clamp = (v) => Math.min(1.5, Math.max(0.85, Math.round(v * 100) / 100));

export default function App() {
  const [scale, setScale] = useStored("scale", 1);
  const [theme, setTheme] = useStored("theme", null);
  const stretchRef = useRef(null);
  useScrollEffects(stretchRef);

  useEffect(() => {
    document.documentElement.style.setProperty("--scale", scale);
  }, [scale]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.dataset.theme = theme;
    else delete root.dataset.theme;
  }, [theme]);

  const toggleTheme = () => {
    const dark = theme
      ? theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  return (
    <>
      <Bar
        title={chapter1.label}
        onSmaller={() => setScale(clamp(scale - 0.1))}
        onLarger={() => setScale(clamp(scale + 0.1))}
        onTheme={toggleTheme}
      />
      <div className="progress" aria-hidden="true" />
      <Notice />
      <main>
        <Hero title={chapter1.title} label={chapter1.label} />
        <Chapter chapter={chapter1} stretchRef={stretchRef} />
      </main>
    </>
  );
}

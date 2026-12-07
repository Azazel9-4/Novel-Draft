export default function Bar({ title, onSmaller, onLarger, onTheme }) {
  return (
    <header className="bar">
      <span>{title}</span>
      <div>
        <button onClick={onSmaller} aria-label="Smaller text">A−</button>
        <button onClick={onLarger} aria-label="Larger text">A+</button>
        <button onClick={onTheme} aria-label="Switch brightness of daytime scenes">◐</button>
      </div>
    </header>
  );
}

import { useEffect, useRef } from "react";

export default function Notice() {
  const ref = useRef(null);

  useEffect(() => {
    let ack = null;
    try { ack = localStorage.getItem("ack"); } catch { /* ignore */ }
    if (ack !== "1") {
      try { ref.current.showModal(); } catch { /* already open */ }
    }
  }, []);

  const onClose = () => {
    try { localStorage.setItem("ack", "1"); } catch { /* ignore */ }
  };

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="notice-title">
      <h2 id="notice-title">Before you read</h2>
      <p>This chapter contains violence, blood, and strong language.</p>
      <form method="dialog">
        <button autoFocus>Start reading</button>
      </form>
    </dialog>
  );
}

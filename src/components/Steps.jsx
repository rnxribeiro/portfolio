// Moldura das seções em etapas (ver useScrollSteps): altura extra + área fixa quando "pinned".
export default function Steps({ steps, n, children, className = "" }) {
  return (
    <div ref={steps.root} className={`steps ${className}`} data-pinned={steps.pinned} style={{ "--n": n }}>
      <div className="steps__sticky">{children}</div>
    </div>
  );
}

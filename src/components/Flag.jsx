// Bandeiras em SVG (emoji de bandeira não aparece no Windows). Decorativas: o nome do idioma vai no texto do botão.
const flags = {
  BR: (
    <>
      <rect width="28" height="20" fill="#009c3b" />
      <path d="M14 2.6 25.4 10 14 17.4 2.6 10Z" fill="#ffdf00" />
      <circle cx="14" cy="10" r="4.6" fill="#002776" />
      <path d="M9.5 9.1c3-.9 6.6-.5 9 1" stroke="#fff" strokeWidth="0.9" fill="none" />
    </>
  ),
  US: (
    <>
      <rect width="28" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#b22234" />)}
      <rect width="12" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[[2, 2], [5, 2], [8, 2], [3.5, 4.2], [6.5, 4.2], [2, 6.4], [5, 6.4], [8, 6.4], [3.5, 8.6], [6.5, 8.6]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x + 0.5} cy={y} r="0.55" fill="#fff" />
      ))}
    </>
  ),
};

export default function Flag({ code, size = 18 }) {
  return (
    <svg className="flag" width={size} height={(size * 20) / 28} viewBox="0 0 28 20" aria-hidden="true" focusable="false">
      {flags[code]}
    </svg>
  );
}

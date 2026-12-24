// Texto com marcações leves, usado nos títulos (dados em src/data e src/i18n/ui.js):
//   *texto* ou [texto] → palavra na cor de destaque
//   ~texto~ → trecho em destaque (segunda linha de títulos)
//   \n → quebra de linha
// words → cada palavra vira um <span class="w"> com índice (--w), para animar palavra por palavra.
const TOKEN = /(\*[^*]+\*|~[^~]+~|\[[^\]]+\])/g;

function split(text, counter, key) {
  return text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) || !w ? w : <span key={`${key}-${i}`} className="w" style={{ "--w": counter.n++ }}>{w}</span>));
}

function inline(line, key, counter) {
  return line.split(TOKEN).filter(Boolean).map((part, i) => {
    const k = `${key}-${i}`;
    const marked = "*~[".includes(part[0]) && part.length > 2;
    const body = marked ? part.slice(1, -1) : part;
    const content = counter ? split(body, counter, k) : body;
    if (!marked) return counter ? <span key={k}>{content}</span> : part;
    if (part[0] === "*") return <em key={k} className="rt-em">{content}</em>;
    if (part[0] === "~") return <span key={k} className="rt-soft">{content}</span>;
    return <span key={k} className="rt-chip">{content}</span>;
  });
}

export default function Rich({ text, words = false }) {
  const lines = String(text ?? "").split("\n");
  const counter = words ? { n: 0 } : null;
  return lines.map((line, i) => (
    <span key={i} className="rt-line" style={{ "--ln": i }}>
      {inline(line, i, counter)}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

import ProjectCard from "./ProjectCard.jsx";

// Apresentação editorial dos projetos: o primeiro em destaque (horizontal) e os demais em pares assimétricos.
export default function Works({ items }) {
  const [first, ...rest] = items;
  return (
    <div className="works">
      {first && <ProjectCard project={first} index={0} total={items.length} variant="feature" />}
      {rest.length > 0 && (
        <div className="works__pair">
          {rest.map((p, n) => <ProjectCard key={p.id} project={p} index={n + 1} total={items.length} delay={n * 100} />)}
        </div>
      )}
    </div>
  );
}

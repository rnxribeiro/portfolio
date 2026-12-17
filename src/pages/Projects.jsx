import { projects } from "../data/projects.js";
import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";
import SectionHead from "../components/SectionHead.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

// /projects — todos os projetos em sequência editorial, alternando o lado do preview.
export default function Projects() {
  const { t, L } = useLang();
  useDocumentMeta({ title: L(seo.projects.title), description: L(seo.projects.description) });
  return (
    <div className="page">
      <section className="section section--first" aria-labelledby="projects-h">
        <div className="container">
          <SectionHead page id="projects-h" index="RNX" label={t("home.worksLabel")} title={t("home.worksTitle")} sub={t("home.worksSub")} />
          <h2 className="sr-only">{t("projects.list")}</h2>
          <div className="works works--index">
            {projects.map((p, n) => <ProjectCard key={p.id} project={p} index={n} total={projects.length} variant={n % 2 ? "feature feature-flip" : "feature"} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

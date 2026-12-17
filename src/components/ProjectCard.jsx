import { ArrowUpRight } from "lucide-react";
import SocialIcon from "./SocialIcon.jsx";
import { useLang } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import Decode from "./Decode.jsx";

const host = (url) => { try { return new URL(url).host; } catch { return ""; } };

// Projeto apresentado como estudo de engenharia: preview dentro de uma "janela" de produto
// (barra técnica com o domínio real ou "build local"), índice, categoria, nome, descrição, stack e links.
// variant: "feature" (horizontal, destaque) | "stack" (vertical). O preview acompanha o cursor com uma luz sutil.
export default function ProjectCard({ project: p, index = 0, total = 1, variant = "stack", delay = 0 }) {
  const { t, L } = useLang();
  const ext = { target: "_blank", rel: "noopener noreferrer" };
  const pad = (n) => String(n).padStart(2, "0");
  const domain = host(p.link) || host(p.github) || t("card.localBuild");

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--py", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal as="article" className={`work work--${variant}`} delay={delay}>
      <div className="work__frame" onPointerMove={onMove}>
        <div className="work__bar" aria-hidden="true">
          <span className="work__dots"><i /><i /><i /></span>
          <span className="work__url"><Decode text={domain} duration={900} /></span>
          <span className="work__idx">{pad(index + 1)}/{pad(total)}</span>
        </div>
        <div className={`work__media${p.imageInvert ? " is-inverted" : ""}`} data-parallax>
          {p.image ? (
            <img src={p.image} alt={t("card.shot", { name: p.title })} loading="lazy" decoding="async" />
          ) : (
            <span className="work__placeholder" aria-hidden="true">{p.title}</span>
          )}
          <span className="work__glow" aria-hidden="true" />
        </div>
      </div>

      <div className="work__info">
        <p className="work__meta"><span className="work__num">{pad(index + 1)}</span><span>{L(p.category)}</span></p>
        <h3 className="work__title">{p.title}</h3>
        <p className="work__desc">{L(p.description)}</p>
        <ul className="work__stack" aria-label={t("card.stack")}>
          {p.technologies.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="work__links">
          {p.link ? (
            <a className="link-cta" href={p.link} {...ext}>{t("card.live")} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> {t("links.external")}</span></a>
          ) : (
            <span className="work__soon">{t("card.inProgress")}</span>
          )}
          {p.github && (
            <a className="link-cta link-cta--quiet" href={p.github} {...ext}><SocialIcon name="github" size={14} /> GitHub<span className="sr-only"> {t("links.external")}</span></a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

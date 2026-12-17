import { useLang } from "../i18n/LanguageContext.jsx";
import { useDocumentMeta } from "../hooks/useDocumentMeta.js";
import { seo } from "../data/seo.js";
import ContactSection from "../components/ContactSection.jsx";

export default function Contact() {
  const { L } = useLang();
  useDocumentMeta({ title: L(seo.contact.title), description: L(seo.contact.description) });
  return <div className="page"><ContactSection page /></div>;
}

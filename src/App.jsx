import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Splash from "./components/Splash.jsx";
import ScrollFx from "./components/ScrollFx.jsx";
import SnakeLine from "./components/SnakeLine.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useLang } from "./i18n/LanguageContext.jsx";

const legacy = [
  ["/about", "/#about"], ["/experience", "/#about"], ["/projects", "/#works"],
  ["/github", "/#stack"], ["/contact", "/#contact"],
];

export default function App() {
  const { t } = useLang();
  const { pathname } = useLocation();

  // a chave por rota faz cada página entrar com a própria transição
  const routes = (
    <div key={pathname} className="route">
      <Routes>
        <Route path="/" element={<Home />} />
        {/* site de uma página só: os endereços das antigas páginas levam à seção equivalente */}
        {legacy.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );

  return (
    <>
      <a className="skip-link" href="#main">{t("a11y.skip")}</a>
      <Splash />
      <ScrollManager />
      <ScrollFx />
      <div className="sheet">
        <SnakeLine />
        <Navbar />
        <main id="main">{routes}</main>
        <Footer />
      </div>
    </>
  );
}

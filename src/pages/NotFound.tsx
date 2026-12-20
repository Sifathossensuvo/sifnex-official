import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useDocumentTitle } from "../lib/hooks";

export default function NotFound() {
  const { d } = useI18n();
  useDocumentTitle(d.meta.notFoundTitle);
  return (
    <div className="grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-display text-[clamp(6rem,20vw,14rem)] font-extrabold leading-none text-violet/40">404</p>
        <h1 className="h2 mt-2">{d.notFound.title}</h1>
        <p className="lead mx-auto mt-4">{d.notFound.body}</p>
        <Link to="/" className="btn btn-primary btn-lg mt-8">{d.notFound.home}</Link>
      </div>
    </div>
  );
}

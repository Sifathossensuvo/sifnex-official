import { CtaBand } from "../components/CtaBand";
import { Faq } from "../components/Faq";
import { Features } from "../components/Features";
import { Hero } from "../components/Hero";
import { How } from "../components/How";
import { Marquee } from "../components/Marquee";
import { Modes } from "../components/Modes";
import { Models } from "../components/Models";
import { OpenSource } from "../components/OpenSource";
import { Safety } from "../components/Safety";
import { Showcase } from "../components/Showcase";
import { Stats } from "../components/Stats";
import { useI18n } from "../i18n";
import { useDocumentTitle } from "../lib/hooks";

export default function Home() {
  const { d } = useI18n();
  useDocumentTitle(d.meta.homeTitle);
  return (
    <>
      <Hero /><Marquee /><Modes /><Safety /><Models /><Features /><Showcase /><How /><Stats /><CtaBand /><Faq /><OpenSource />
    </>
  );
}

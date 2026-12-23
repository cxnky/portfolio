import AsphaltFeature from "@/components/projects/AsphaltFeature";
import Contact from "@/components/home/Contact";
import Entrance from "@/components/home/Entrance";
import ExperienceList from "@/components/experience/ExperienceList";
import OtherProjects from "@/components/projects/OtherProjects";
import SiteHeader from "@/components/layout/SiteHeader";
import { asphalt, epicOres, experience, inProgress, watchtower } from "@/data/portfolio";

export default function Home() {
  return (
    <div id="top">
      <Entrance />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <ExperienceList experience={experience} />
        <AsphaltFeature asphalt={asphalt} />
        <OtherProjects featured={watchtower} inProgress={inProgress} epicOres={epicOres} />
        <Contact />
      </main>
    </div>
  );
}

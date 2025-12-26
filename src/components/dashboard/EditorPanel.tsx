import { PortfolioData } from "@/types/portfolio";
import HeroEditor from "./editors/HeroEditor";
import AboutEditor from "./editors/AboutEditor";
import SkillsEditor from "./editors/SkillsEditor";
import ProjectsEditor from "./editors/ProjectsEditor";
import ExperienceEditor from "./editors/ExperienceEditor";
import SocialEditor from "./editors/SocialEditor";
import TemplatesPanel from "./editors/TemplatesPanel";
import CustomizePanel from "./editors/CustomizePanel";
import ContactEditor from "./editors/ContactEditor";
import SettingsPanel from "./editors/SettingsPanel";

interface EditorPanelProps {
  portfolioData: PortfolioData;
  activeSection: string;
  onUpdate: (section: keyof PortfolioData, data: any) => void;
}

const EditorPanel = ({ portfolioData, activeSection, onUpdate }: EditorPanelProps) => {
  const renderEditor = () => {
    switch (activeSection) {
      case "templates":
        return (
          <TemplatesPanel
            currentTemplate={portfolioData.template}
            onChange={(template) => onUpdate("template", template)}
          />
        );
      case "customize":
        return (
          <CustomizePanel
            data={portfolioData.customize}
            onChange={(data) => onUpdate("customize", data)}
          />
        );
      case "hero":
        return (
          <HeroEditor
            data={portfolioData.hero}
            onChange={(data) => onUpdate("hero", data)}
            template={portfolioData.template}
          />
        );
      case "about":
        return (
          <AboutEditor
            data={portfolioData.about}
            onChange={(data) => onUpdate("about", data)}
            template={portfolioData.template}
          />
        );
      case "skills":
        return (
          <SkillsEditor
            data={portfolioData.skills}
            onChange={(data) => onUpdate("skills", data)}
          />
        );
      case "projects":
        return (
          <ProjectsEditor
            data={portfolioData.projects}
            onChange={(data) => onUpdate("projects", data)}
            template={portfolioData.template}
          />
        );
      case "experience":
        return (
          <ExperienceEditor
            data={portfolioData.experience}
            onChange={(data) => onUpdate("experience", data)}
          />
        );
      case "social":
        return (
          <SocialEditor
            data={portfolioData.social}
            onChange={(data) => onUpdate("social", data)}
          />
        );
      case "contact":
        return (
          <ContactEditor
            whatsapp={portfolioData.about.whatsapp}
            onChange={(whatsapp) => onUpdate("about", { ...portfolioData.about, whatsapp })}
          />
        );
      case "settings":
        return (
          <SettingsPanel
            subdomain={portfolioData.subdomain}
            onChange={(subdomain) => onUpdate("subdomain", subdomain)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full lg:w-[380px] xl:w-[420px] 2xl:w-[480px] border-r border-border bg-card overflow-y-auto flex-1 lg:flex-none">
      <div className="p-4 sm:p-6">{renderEditor()}</div>
    </div>
  );
};

export default EditorPanel;

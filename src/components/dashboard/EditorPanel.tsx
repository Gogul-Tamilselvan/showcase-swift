import { PortfolioData } from "@/types/portfolio";
import HeroEditor from "./editors/HeroEditor";
import AboutEditor from "./editors/AboutEditor";
import SkillsEditor from "./editors/SkillsEditor";
import ProjectsEditor from "./editors/ProjectsEditor";
import ExperienceEditor from "./editors/ExperienceEditor";
import SocialEditor from "./editors/SocialEditor";
import TemplatesPanel from "./editors/TemplatesPanel";
import MessagesPanel from "./editors/MessagesPanel";
import SettingsPanel from "./editors/SettingsPanel";

interface EditorPanelProps {
  portfolioData: PortfolioData;
  activeSection: string;
  onUpdate: (section: keyof PortfolioData, data: any) => void;
}

const EditorPanel = ({ portfolioData, activeSection, onUpdate }: EditorPanelProps) => {
  const renderEditor = () => {
    switch (activeSection) {
      case "hero":
        return (
          <HeroEditor
            data={portfolioData.hero}
            onChange={(data) => onUpdate("hero", data)}
          />
        );
      case "about":
        return (
          <AboutEditor
            data={portfolioData.about}
            onChange={(data) => onUpdate("about", data)}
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
      case "templates":
        return (
          <TemplatesPanel
            currentTemplate={portfolioData.template}
            onChange={(template) => onUpdate("template", template)}
          />
        );
      case "messages":
        return <MessagesPanel />;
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
    <div className="w-[400px] border-r border-border bg-card overflow-y-auto">
      <div className="p-6">{renderEditor()}</div>
    </div>
  );
};

export default EditorPanel;

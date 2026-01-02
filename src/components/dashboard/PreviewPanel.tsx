import { PortfolioData } from "@/types/portfolio";
import DeveloperPreview from "./previews/DeveloperPreview";
import DesignerPreview from "./previews/DesignerPreview";
import PhotographerPreview from "./previews/PhotographerPreview";
import WriterPreview from "./previews/WriterPreview";
import MarketerPreview from "./previews/MarketerPreview";
import ArtistPreview from "./previews/ArtistPreview";
import FreelancerPreview from "./previews/FreelancerPreview";
import StudentPreview from "./previews/StudentPreview";
import UIUXDesignerPreview from "./previews/UIUXDesignerPreview";

interface PreviewPanelProps {
  portfolioData: PortfolioData;
  previewMode: "desktop" | "mobile";
}

const PreviewPanel = ({ portfolioData, previewMode }: PreviewPanelProps) => {
  // Get dynamic URL from browser
  const baseUrl = window.location.origin;
  const portfolioUrl = `${baseUrl}/portfolio/${portfolioData.subdomain}`;

  const renderPreview = () => {
    // Render based on template instead of profession
    switch (portfolioData.template) {
      case "uiuxdesigner":
        return <UIUXDesignerPreview data={portfolioData} />;
      case "developer":
        return <DeveloperPreview data={portfolioData} />;
      case "designer":
        return <DesignerPreview data={portfolioData} />;
      case "photographer":
        return <PhotographerPreview data={portfolioData} />;
      case "writer":
        return <WriterPreview data={portfolioData} />;
      case "marketer":
        return <MarketerPreview data={portfolioData} />;
      case "artist":
        return <ArtistPreview data={portfolioData} />;
      case "freelancer":
        return <FreelancerPreview data={portfolioData} />;
      case "student":
        return <StudentPreview data={portfolioData} />;
      default:
        return <DeveloperPreview data={portfolioData} />;
    }
  };

  return (
    <div className="flex-1 bg-secondary/30 p-3 sm:p-4 lg:p-6 overflow-y-auto">
      <div
        className={`mx-auto transition-all duration-300 ${
          previewMode === "mobile" ? "max-w-[375px]" : "max-w-full lg:max-w-4xl 2xl:max-w-5xl"
        }`}
      >
        {/* Browser Chrome */}
        <div className="bg-card rounded-xl lg:rounded-2xl shadow-large overflow-hidden border border-border">
          <div className="hidden sm:flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
              <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-lg text-sm text-muted-foreground">
                <span className="truncate max-w-[200px] sm:max-w-none">{portfolioUrl}</span>
              </div>
            </div>
          </div>

          {/* Portfolio Preview */}
          <div className="min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
            {renderPreview()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;

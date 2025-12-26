import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Globe, Eye, Loader2 } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { useState } from "react";

interface DashboardHeaderProps {
  portfolioData: PortfolioData;
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
  onPublish: () => void;
}

const DashboardHeader = ({
  portfolioData,
  previewMode,
  onPreviewModeChange,
  onPublish,
}: DashboardHeaderProps) => {
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = async () => {
    setIsPublishing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onPublish();
    setIsPublishing(false);
  };

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Globe className="w-4 h-4 text-muted-foreground hidden sm:block" />
          <span className="text-muted-foreground truncate max-w-[120px] sm:max-w-none">
            {portfolioData.subdomain}.epiquio.io
          </span>
          {portfolioData.published && (
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
              Live
            </span>
          )}
        </div>
      </div>

      {/* Center Section - Preview Toggle */}
      <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
        <button
          onClick={() => onPreviewModeChange("desktop")}
          className={`p-2 rounded-md transition-colors ${
            previewMode === "desktop"
              ? "bg-background shadow-sm"
              : "hover:bg-background/50"
          }`}
          aria-label="Desktop preview"
        >
          <Monitor className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPreviewModeChange("mobile")}
          className={`p-2 rounded-md transition-colors ${
            previewMode === "mobile"
              ? "bg-background shadow-sm"
              : "hover:bg-background/50"
          }`}
          aria-label="Mobile preview"
        >
          <Smartphone className="w-4 h-4" />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="sm" className="hidden sm:flex">
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
        <Button
          variant={portfolioData.published ? "secondary" : "hero"}
          size="sm"
          onClick={handlePublish}
          disabled={isPublishing}
        >
          {isPublishing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              <span className="hidden sm:inline">Publishing...</span>
            </>
          ) : portfolioData.published ? (
            "Unpublish"
          ) : (
            "Publish"
          )}
        </Button>
      </div>
    </header>
  );
};

export default DashboardHeader;

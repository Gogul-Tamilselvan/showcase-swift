import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Globe, Loader2, Share2, Copy, Check, ExternalLink, LogOut, Cloud } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

interface DashboardHeaderProps {
  portfolioData: PortfolioData;
  previewMode: "desktop" | "mobile";
  onPreviewModeChange: (mode: "desktop" | "mobile") => void;
  onPublish: () => void;
  isSaving?: boolean;
}

const DashboardHeader = ({
  portfolioData,
  previewMode,
  onPreviewModeChange,
  onPublish,
  isSaving = false,
}: DashboardHeaderProps) => {
  const { logout } = useAuth();
  const [isPublishing, setIsPublishing] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  // Get base URL from browser
  const baseUrl = window.location.origin;
  const portfolioUrl = `${baseUrl}/portfolio/${portfolioData.subdomain}`;

  const handlePublish = async () => {
    setIsPublishing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onPublish();
    setIsPublishing(false);
    
    // Show share dialog after publishing (only when going from unpublished to published)
    if (!portfolioData.published) {
      setShowShareDialog(true);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  const openInNewTab = () => {
    window.open(portfolioUrl, "_blank");
  };

  return (
    <>
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Globe className="w-4 h-4 text-muted-foreground hidden sm:block" />
            <span className="text-muted-foreground truncate max-w-[200px] sm:max-w-none">
              {portfolioUrl}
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
          {/* Saving Indicator */}
          {isSaving && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Cloud className="w-4 h-4 animate-pulse" />
              <span className="hidden sm:inline">Saving...</span>
            </div>
          )}
          
          {portfolioData.published && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex"
              onClick={() => setShowShareDialog(true)}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          )}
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
          
          {/* Logout Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            className="text-muted-foreground hover:text-foreground"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-md mx-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Share2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
              Your portfolio is live!
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              Share your portfolio with the world.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
            {/* URL Display - short path */}
            <div className="rounded-lg border border-border bg-muted p-3 text-center">
              <p className="text-sm sm:text-base text-foreground font-medium">
                /portfolio/{portfolioData.subdomain}
              </p>
            </div>
            
            {/* Buttons - stack on very small screens */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={openInNewTab}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open
              </Button>
              <Button
                variant="hero"
                className="flex-1"
                onClick={copyToClipboard}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DashboardHeader;

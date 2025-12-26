import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Globe, Eye, Loader2, Share2, Copy, Check, ExternalLink } from "lucide-react";
import { PortfolioData } from "@/types/portfolio";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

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
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  const portfolioUrl = `https://${portfolioData.subdomain}.epiquio.io`;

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
        </div>
      </header>

      {/* Share Dialog */}
      <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-primary" />
              Your portfolio is live!
            </DialogTitle>
            <DialogDescription>
              Share your portfolio with the world. Anyone with this link can view it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            {/* Current Link Display */}
            <div className="flex items-center rounded-lg overflow-hidden border border-border">
              <div className="flex-1 px-4 py-3 bg-background text-foreground font-medium">
                {portfolioData.subdomain}
              </div>
              <div className="px-4 py-3 bg-muted text-muted-foreground text-sm border-l border-border">
                .epiquio.io
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={openInNewTab}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Portfolio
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

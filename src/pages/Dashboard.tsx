import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import EditorPanel from "@/components/dashboard/EditorPanel";
import PreviewPanel from "@/components/dashboard/PreviewPanel";
import { PortfolioData } from "@/types/portfolio";
import { Menu, Share2, Copy, Check, ExternalLink, Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { savePortfolio, getPortfolioByUserId } from "@/lib/portfolioService";

const initialPortfolioData: PortfolioData = {
  hero: {
    name: "",
    title: "",
    subtitle: "",
    avatarInitials: "",
  },
  about: {
    description: "",
    location: "",
    email: "",
    whatsapp: "",
    available: true,
  },
  skills: [],
  projects: [],
  experience: [],
  social: {
    github: "",
    linkedin: "",
    twitter: "",
    website: "",
  },
  customize: {
    accentColor: "emerald",
    fontStyle: "modern",
    profileImage: "",
  },
  template: "developer" as const,
  published: false,
  subdomain: "",
};

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialPortfolioData);
  const [activeSection, setActiveSection] = useState("templates");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Get dynamic URL from browser
  const baseUrl = window.location.origin;
  const portfolioUrl = `${baseUrl}/portfolio/${portfolioData.subdomain}`;

  // Load portfolio data on mount
  useEffect(() => {
    const loadPortfolio = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const data = await getPortfolioByUserId(user.uid);
        if (data) {
          setPortfolioData(data);
        } else {
          // Set default subdomain from email
          const defaultSubdomain = user.email?.split("@")[0]?.toLowerCase().replace(/[^a-z0-9]/g, "") || "myportfolio";
          setPortfolioData(prev => ({
            ...prev,
            subdomain: defaultSubdomain,
            hero: {
              ...prev.hero,
              name: user.displayName || "",
            },
            about: {
              ...prev.about,
              email: user.email || "",
            }
          }));
        }
      } catch (error) {
        console.error("Error loading portfolio:", error);
        toast.error("Failed to load portfolio");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      loadPortfolio();
    }
  }, [user, authLoading]);

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  // Auto-save with debounce
  const saveToFirestore = useCallback(async (data: PortfolioData) => {
    if (!user) return;
    
    setSaving(true);
    try {
      await savePortfolio(user.uid, data);
    } catch (error) {
      console.error("Error saving:", error);
    } finally {
      setSaving(false);
    }
  }, [user]);

  // Debounced save effect
  useEffect(() => {
    if (!user || loading) return;
    
    const timeoutId = setTimeout(() => {
      saveToFirestore(portfolioData);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [portfolioData, user, loading, saveToFirestore]);

  const updatePortfolioData = (section: keyof PortfolioData, data: any) => {
    setPortfolioData((prev) => ({
      ...prev,
      [section]: data,
    }));
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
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

  const handlePublish = async () => {
    const wasPublished = portfolioData.published;
    updatePortfolioData("published", !portfolioData.published);
    
    // Show share dialog when publishing (not unpublishing)
    if (!wasPublished) {
      setShowShareDialog(true);
      toast.success("Portfolio published!");
    } else {
      toast.success("Portfolio unpublished");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <DashboardSidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          currentTemplate={portfolioData.template}
        />
      </div>

      {/* Mobile Header with Menu */}
      <div className="lg:hidden flex items-center justify-between p-3 border-b border-border bg-card">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            <DashboardSidebar
              isOpen={true}
              onToggle={() => {}}
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
              currentTemplate={portfolioData.template}
            />
          </SheetContent>
        </Sheet>

        {/* Mobile View Toggle */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
          <button
            onClick={() => setMobileView("editor")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              mobileView === "editor"
                ? "bg-background shadow-sm"
                : "hover:bg-background/50"
            }`}
          >
            Edit
          </button>
          <button
            onClick={() => setMobileView("preview")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              mobileView === "preview"
                ? "bg-background shadow-sm"
                : "hover:bg-background/50"
            }`}
          >
            Preview
          </button>
        </div>

        <div className="flex items-center gap-2">
          {portfolioData.published && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowShareDialog(true)}
            >
              <Share2 className="w-4 h-4" />
            </Button>
          )}
          <Button
            variant={portfolioData.published ? "secondary" : "hero"}
            size="sm"
            onClick={handlePublish}
          >
            {portfolioData.published ? "Unpublish" : "Publish"}
          </Button>
        </div>
      </div>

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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Header */}
        <div className="hidden lg:block">
          <DashboardHeader
            portfolioData={portfolioData}
            previewMode={previewMode}
            onPreviewModeChange={setPreviewMode}
            onPublish={() => updatePortfolioData("published", !portfolioData.published)}
            isSaving={saving}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Editor Panel - Mobile shows based on mobileView, Desktop always shows */}
          <div className={`${mobileView === "editor" ? "flex" : "hidden"} lg:flex flex-col flex-1 lg:flex-none`}>
            <EditorPanel
              portfolioData={portfolioData}
              activeSection={activeSection}
              onUpdate={updatePortfolioData}
            />
          </div>

          {/* Preview Panel - Mobile shows based on mobileView, Desktop always shows */}
          <div className={`${mobileView === "preview" ? "flex" : "hidden"} lg:flex flex-col flex-1`}>
            <PreviewPanel
              portfolioData={portfolioData}
              previewMode={previewMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

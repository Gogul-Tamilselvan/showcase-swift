import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import EditorPanel from "@/components/dashboard/EditorPanel";
import PreviewPanel from "@/components/dashboard/PreviewPanel";
import { PortfolioData } from "@/types/portfolio";
import { Menu, Share2, Copy, Check, ExternalLink } from "lucide-react";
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

const initialPortfolioData: PortfolioData = {
  hero: {
    name: "John Developer",
    title: "Full Stack Developer",
    subtitle: "Building beautiful, scalable web applications",
    avatarInitials: "JD",
  },
  about: {
    description:
      "I'm a passionate developer with 5+ years of experience building web applications. I specialize in React, TypeScript, and Node.js.",
    location: "San Francisco, CA",
    email: "john@example.com",
    whatsapp: "+1 234 567 8900",
    available: true,
  },
  skills: [
    { name: "React", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "Python", level: 75 },
    { name: "AWS", level: 70 },
  ],
  projects: [
    {
      id: "1",
      title: "E-commerce Platform",
      description: "A full-featured e-commerce platform with payment integration",
      tags: ["React", "Node.js", "Stripe"],
      link: "#",
    },
    {
      id: "2",
      title: "Task Management App",
      description: "Real-time collaborative task management application",
      tags: ["React", "Firebase", "TypeScript"],
      link: "#",
    },
    {
      id: "3",
      title: "Analytics Dashboard",
      description: "Data visualization dashboard for business metrics",
      tags: ["React", "D3.js", "Python"],
      link: "#",
    },
  ],
  experience: [
    {
      id: "1",
      company: "Tech Corp",
      role: "Senior Developer",
      period: "2022 - Present",
      description: "Leading frontend development for the main product",
    },
    {
      id: "2",
      company: "Startup Inc",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Built and maintained multiple web applications",
    },
  ],
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    website: "",
  },
  customize: {
    accentColor: "emerald",
    fontStyle: "modern",
    profileImage: "",
  },
  template: "developer" as const,
  published: false,
  subdomain: "johndeveloper",
};

const Dashboard = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialPortfolioData);
  const [activeSection, setActiveSection] = useState("templates");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  // Get dynamic URL from browser
  const baseUrl = window.location.origin;
  const portfolioUrl = `${baseUrl}/portfolio/${portfolioData.subdomain}`;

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

  const handlePublish = () => {
    const wasPublished = portfolioData.published;
    updatePortfolioData("published", !portfolioData.published);
    
    // Show share dialog when publishing (not unpublishing)
    if (!wasPublished) {
      setShowShareDialog(true);
    }
  };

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
            {/* URL Display - scrollable on mobile */}
            <div className="rounded-lg border border-border bg-muted p-3 overflow-x-auto">
              <p className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                {portfolioUrl}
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

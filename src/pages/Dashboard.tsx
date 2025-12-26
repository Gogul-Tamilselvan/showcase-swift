import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import EditorPanel from "@/components/dashboard/EditorPanel";
import PreviewPanel from "@/components/dashboard/PreviewPanel";
import { PortfolioData } from "@/types/portfolio";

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
  template: "developer",
  profession: "developer",
  published: false,
  subdomain: "johndeveloper",
};

const Dashboard = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialPortfolioData);
  const [activeSection, setActiveSection] = useState("profession");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const updatePortfolioData = (section: keyof PortfolioData, data: any) => {
    setPortfolioData((prev) => ({
      ...prev,
      [section]: data,
    }));
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <DashboardHeader
          portfolioData={portfolioData}
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
          onPublish={() => updatePortfolioData("published", !portfolioData.published)}
        />

        <div className="flex-1 flex overflow-hidden">
          {/* Editor Panel */}
          <EditorPanel
            portfolioData={portfolioData}
            activeSection={activeSection}
            onUpdate={updatePortfolioData}
          />

          {/* Preview Panel */}
          <PreviewPanel
            portfolioData={portfolioData}
            previewMode={previewMode}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

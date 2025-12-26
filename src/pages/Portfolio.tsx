import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { PortfolioData } from "@/types/portfolio";
import DeveloperPreview from "@/components/dashboard/previews/DeveloperPreview";
import DesignerPreview from "@/components/dashboard/previews/DesignerPreview";
import PhotographerPreview from "@/components/dashboard/previews/PhotographerPreview";
import WriterPreview from "@/components/dashboard/previews/WriterPreview";
import MarketerPreview from "@/components/dashboard/previews/MarketerPreview";
import ArtistPreview from "@/components/dashboard/previews/ArtistPreview";
import FreelancerPreview from "@/components/dashboard/previews/FreelancerPreview";
import StudentPreview from "@/components/dashboard/previews/StudentPreview";
import { Loader2 } from "lucide-react";

// Demo portfolio data - in production this would come from a database
const demoPortfolios: Record<string, PortfolioData> = {
  johndeveloper: {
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
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
      },
      {
        id: "2",
        title: "Task Management App",
        description: "Real-time collaborative task management application",
        tags: ["React", "Firebase", "TypeScript"],
        link: "#",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600",
      },
      {
        id: "3",
        title: "Analytics Dashboard",
        description: "Data visualization dashboard for business metrics",
        tags: ["React", "D3.js", "Python"],
        link: "#",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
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
    template: "developer",
    published: true,
    subdomain: "johndeveloper",
  },
};

const Portfolio = () => {
  const { subdomain } = useParams<{ subdomain: string }>();
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // Simulate fetching portfolio data
    const fetchPortfolio = async () => {
      setLoading(true);
      
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      if (subdomain && demoPortfolios[subdomain]) {
        setPortfolioData(demoPortfolios[subdomain]);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
      
      setLoading(false);
    };

    fetchPortfolio();
  }, [subdomain]);

  const renderPortfolio = () => {
    if (!portfolioData) return null;

    switch (portfolioData.template) {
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4 px-4">
          <h1 className="text-4xl font-bold text-foreground">Portfolio Not Found</h1>
          <p className="text-muted-foreground max-w-md">
            The portfolio you're looking for doesn't exist or hasn't been published yet.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {renderPortfolio()}
    </div>
  );
};

export default Portfolio;

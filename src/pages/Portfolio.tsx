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
import UIUXDesignerPreview from "@/components/dashboard/previews/UIUXDesignerPreview";
import { Loader2 } from "lucide-react";
import { getPortfolioBySubdomain } from "@/lib/portfolioService";

const Portfolio = () => {
  const { subdomain } = useParams<{ subdomain: string }>();
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPortfolio = async () => {
      if (!subdomain) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setLoading(true);
      
      try {
        const data = await getPortfolioBySubdomain(subdomain);
        
        if (data) {
          setPortfolioData(data);
          setNotFound(false);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [subdomain]);

  const renderPortfolio = () => {
    if (!portfolioData) return null;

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

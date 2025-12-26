import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const templates = [
  {
    id: "developer",
    name: "Developer Pro",
    category: "Developer",
    description: "Clean, code-focused design perfect for software engineers and developers.",
    gradient: "from-primary/20 to-accent/20",
    preview: {
      initials: "JD",
      title: "John Developer",
      subtitle: "Full Stack Engineer",
      tags: ["React", "Node.js", "TypeScript"]
    }
  },
  {
    id: "designer",
    name: "Creative Canvas",
    category: "Designer",
    description: "Visual-first layout that puts your creative work front and center.",
    gradient: "from-accent/20 to-primary/20",
    preview: {
      initials: "SD",
      title: "Sarah Designer",
      subtitle: "UI/UX Designer",
      tags: ["Figma", "Branding", "Motion"]
    }
  },
  {
    id: "minimal",
    name: "Minimal Edge",
    category: "Minimal",
    description: "Less is more. A clean, distraction-free portfolio for any profession.",
    gradient: "from-muted to-secondary",
    preview: {
      initials: "MK",
      title: "Mike Kreator",
      subtitle: "Content Creator",
      tags: ["Video", "Photo", "Writing"]
    }
  },
  {
    id: "creative",
    name: "Bold Creative",
    category: "Creative",
    description: "Stand out with bold colors and dynamic layouts for artists and creators.",
    gradient: "from-accent/30 to-destructive/20",
    preview: {
      initials: "AC",
      title: "Amy Creative",
      subtitle: "Digital Artist",
      tags: ["3D Art", "NFTs", "Animation"]
    }
  },
];

const TemplatesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTemplate = () => {
    setActiveIndex((prev) => (prev + 1) % templates.length);
  };

  const prevTemplate = () => {
    setActiveIndex((prev) => (prev - 1 + templates.length) % templates.length);
  };

  return (
    <section id="templates" className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Templates
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Pick Your Perfect
            <span className="text-gradient-accent"> Template</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from our collection of professionally designed templates. 
            Each one is fully customizable and optimized for your profession.
          </p>
        </div>

        {/* Template Showcase */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevTemplate}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border shadow-medium flex items-center justify-center hover:bg-secondary transition-colors"
            aria-label="Previous template"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextTemplate}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border shadow-medium flex items-center justify-center hover:bg-secondary transition-colors"
            aria-label="Next template"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Template Preview */}
          <div className="bg-card rounded-2xl shadow-large overflow-hidden border border-border/50">
            {/* Browser Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 px-4 py-1.5 bg-background rounded-lg text-sm text-muted-foreground">
                  <span>preview.foliofy.io/{templates[activeIndex].id}</span>
                </div>
              </div>
            </div>

            {/* Template Content */}
            <div className={`aspect-[16/10] bg-gradient-to-br ${templates[activeIndex].gradient} p-8 md:p-16 transition-all duration-500`}>
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full gradient-primary flex items-center justify-center mb-6 shadow-glow">
                  <span className="text-2xl md:text-4xl font-bold text-primary-foreground">
                    {templates[activeIndex].preview.initials}
                  </span>
                </div>
                <h3 className="text-2xl md:text-4xl font-bold mb-2">
                  {templates[activeIndex].preview.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  {templates[activeIndex].preview.subtitle}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {templates[activeIndex].preview.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-card/80 backdrop-blur-sm rounded-full text-sm font-medium border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Template Info */}
          <div className="mt-8 text-center">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3">
              {templates[activeIndex].category}
            </span>
            <h3 className="text-2xl font-bold mb-2">{templates[activeIndex].name}</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              {templates[activeIndex].description}
            </p>
          </div>

          {/* Template Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {templates.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to template ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;

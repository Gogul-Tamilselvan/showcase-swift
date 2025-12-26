import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const templates = [
  {
    id: "developer",
    name: "Developer Pro",
    category: "Developer",
    description: "Clean, code-focused design perfect for software engineers and developers.",
    gradient: "from-primary/20 via-primary/10 to-transparent",
    color: "primary",
    professions: ["Software Engineer", "Full Stack", "Frontend", "Backend", "DevOps"],
  },
  {
    id: "designer",
    name: "Creative Canvas",
    category: "Designer",
    description: "Visual-first layout that puts your creative work front and center.",
    gradient: "from-pink-500/20 via-pink-500/10 to-transparent",
    color: "pink",
    professions: ["UI/UX Designer", "Graphic Designer", "Product Designer", "Art Director"],
  },
  {
    id: "minimal",
    name: "Minimal Edge",
    category: "Minimal",
    description: "Less is more. A clean, distraction-free portfolio for any profession.",
    gradient: "from-blue-500/20 via-blue-500/10 to-transparent",
    color: "blue",
    professions: ["Consultant", "Manager", "Analyst", "Executive"],
  },
  {
    id: "creative",
    name: "Bold Creative",
    category: "Creative",
    description: "Stand out with bold colors and dynamic layouts for artists and creators.",
    gradient: "from-orange-500/20 via-orange-500/10 to-transparent",
    color: "orange",
    professions: ["Artist", "Illustrator", "Animator", "3D Artist", "Photographer"],
  },
  {
    id: "writer",
    name: "Storyteller",
    category: "Writer",
    description: "Typography-focused design for writers, journalists, and content creators.",
    gradient: "from-emerald-500/20 via-emerald-500/10 to-transparent",
    color: "emerald",
    professions: ["Writer", "Journalist", "Content Creator", "Copywriter", "Editor"],
  },
  {
    id: "marketer",
    name: "Growth Pro",
    category: "Marketer",
    description: "Data-driven layout showcasing metrics and campaign success stories.",
    gradient: "from-violet-500/20 via-violet-500/10 to-transparent",
    color: "violet",
    professions: ["Marketing Manager", "Growth Hacker", "SEO Specialist", "Social Media"],
  },
  {
    id: "photographer",
    name: "Gallery",
    category: "Photographer",
    description: "Image-centric gallery layout to showcase your visual portfolio.",
    gradient: "from-cyan-500/20 via-cyan-500/10 to-transparent",
    color: "cyan",
    professions: ["Photographer", "Videographer", "Cinematographer", "Director"],
  },
  {
    id: "freelancer",
    name: "Freelance Hub",
    category: "Freelancer",
    description: "Multi-purpose template for freelancers with testimonials and services.",
    gradient: "from-amber-500/20 via-amber-500/10 to-transparent",
    color: "amber",
    professions: ["Freelancer", "Consultant", "Coach", "Trainer", "Contractor"],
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
    <section id="templates" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary border border-border rounded-full text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
            Templates
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Pick Your Perfect{" "}
            <span className="text-gradient-gold">Template</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            8 professionally designed templates for every profession. 
            Each one is fully customizable.
          </p>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
          {templates.map((template, index) => (
            <button
              key={template.id}
              onClick={() => setActiveIndex(index)}
              className={`relative p-4 rounded-xl border text-left transition-all duration-300 ${
                activeIndex === index
                  ? "border-primary bg-card shadow-glow"
                  : "border-border bg-card/50 hover:border-primary/30"
              }`}
            >
              {activeIndex === index && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
              <div
                className={`w-full h-16 rounded-lg bg-gradient-to-br ${template.gradient} mb-3`}
              />
              <h3 className="font-semibold text-sm mb-0.5">{template.name}</h3>
              <p className="text-xs text-muted-foreground">{template.category}</p>
            </button>
          ))}
        </div>

        {/* Active Template Preview */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevTemplate}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Previous template"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTemplate}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Next template"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Preview Card */}
            <div className="bg-card rounded-2xl shadow-large overflow-hidden border border-border">
              <div
                className={`aspect-[16/9] bg-gradient-to-br ${templates[activeIndex].gradient} p-8 md:p-16 flex items-center justify-center transition-all duration-500`}
              >
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary border-2 border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {templates[activeIndex].name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-2">
                    {templates[activeIndex].name}
                  </h3>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    {templates[activeIndex].description}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {templates[activeIndex].professions.slice(0, 4).map((prof) => (
                      <span
                        key={prof}
                        className="px-3 py-1.5 bg-secondary/80 backdrop-blur-sm rounded-lg text-xs font-medium border border-border/50"
                      >
                        {prof}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Template Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {templates.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 w-2 hover:bg-muted-foreground/50"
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

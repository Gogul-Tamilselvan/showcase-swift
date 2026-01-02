import { useState } from "react";
import { Check, Code, Palette, Camera, PenTool, TrendingUp, Brush, Briefcase, GraduationCap, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  gradient: string;
  icon: React.ElementType;
  features: string[];
}

const templates: Template[] = [
  {
    id: "uiuxdesigner",
    name: "UI/UX Designer",
    description: "Purple-themed design for UI/UX professionals",
    category: "UI/UX Designer",
    gradient: "from-purple-500/30 to-pink-500/10",
    icon: Layers,
    features: ["Services showcase", "Testimonials", "Contact form"],
  },
  {
    id: "developer",
    name: "Developer Pro",
    description: "Terminal-style design for software engineers",
    category: "Developer",
    gradient: "from-emerald-500/30 to-emerald-500/10",
    icon: Code,
    features: ["GitHub integration", "Code snippets", "Tech stack"],
  },
  {
    id: "designer",
    name: "Creative Canvas",
    description: "Visual-first design for UI/UX designers",
    category: "Designer",
    gradient: "from-pink-500/30 to-violet-500/10",
    icon: Palette,
    features: ["Gallery focus", "Case studies", "Color accents"],
  },
  {
    id: "photographer",
    name: "Gallery Focus",
    description: "Full-screen visuals for photographers",
    category: "Photographer",
    gradient: "from-cyan-500/30 to-cyan-500/10",
    icon: Camera,
    features: ["Image gallery", "Dark theme", "Cinematic"],
  },
  {
    id: "writer",
    name: "Editorial",
    description: "Typography-first for writers & journalists",
    category: "Writer",
    gradient: "from-amber-500/30 to-amber-500/10",
    icon: PenTool,
    features: ["Reading focused", "Serif fonts", "Clean layout"],
  },
  {
    id: "marketer",
    name: "Growth Pro",
    description: "Data-driven design for marketers",
    category: "Marketer",
    gradient: "from-violet-500/30 to-violet-500/10",
    icon: TrendingUp,
    features: ["Metrics display", "Case studies", "ROI focus"],
  },
  {
    id: "artist",
    name: "Bold Creative",
    description: "Expressive design for digital artists",
    category: "Artist",
    gradient: "from-orange-500/30 to-red-500/10",
    icon: Brush,
    features: ["Art gallery", "Animated", "Bold colors"],
  },
  {
    id: "freelancer",
    name: "Service Pro",
    description: "Business-focused for freelancers & consultants",
    category: "Freelancer",
    gradient: "from-blue-500/30 to-blue-500/10",
    icon: Briefcase,
    features: ["Testimonials", "Services", "Booking CTA"],
  },
  {
    id: "student",
    name: "Fresh Start",
    description: "Friendly design for students & graduates",
    category: "Student",
    gradient: "from-rose-500/30 to-pink-500/10",
    icon: GraduationCap,
    features: ["Education focus", "Projects", "Certifications"],
  },
];

interface TemplatesPanelProps {
  currentTemplate: string;
  onChange: (template: string) => void;
}

const TemplatesPanel = ({ currentTemplate, onChange }: TemplatesPanelProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const currentTemplateData = templates.find(t => t.id === currentTemplate);

  return (
    <div className="space-y-6">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-display font-semibold mb-1">Choose Your Template</h2>
            <p className="text-sm text-muted-foreground">
              Select a template that matches your profession and style.
            </p>
          </div>
          <CollapsibleTrigger asChild>
            <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
          </CollapsibleTrigger>
        </div>

        {/* Show current template when collapsed */}
        {!isOpen && currentTemplateData && (
          <div className="mt-4 p-3 rounded-xl border border-primary bg-primary/5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${currentTemplateData.gradient} flex items-center justify-center`}>
                <currentTemplateData.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{currentTemplateData.name}</h3>
                <span className="text-xs text-muted-foreground">{currentTemplateData.category}</span>
              </div>
            </div>
          </div>
        )}

        <CollapsibleContent className="mt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {templates.map((template) => {
              const isSelected = currentTemplate === template.id;
              const IconComponent = template.icon;
              
              return (
                <button
                  key={template.id}
                  onClick={() => onChange(template.id)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-glow"
                      : "border-border hover:border-primary/30 bg-card/50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${template.gradient} flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-foreground'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <h3 className="font-semibold text-sm">{template.name}</h3>
                          <span className="text-xs text-muted-foreground">{template.category}</span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-1">{template.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs px-2 py-0.5 bg-secondary rounded-md text-muted-foreground"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 p-4 rounded-lg bg-secondary/50 border border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-primary">Pro tip:</span> Upgrade to unlock premium templates and custom color themes.
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default TemplatesPanel;

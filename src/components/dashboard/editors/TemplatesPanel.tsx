import { Check } from "lucide-react";
import { ProfessionType } from "@/types/portfolio";

interface Template {
  id: string;
  name: string;
  description: string;
  gradient: string;
  forProfessions: ProfessionType[];
}

const templates: Template[] = [
  {
    id: "modern",
    name: "Modern Pro",
    description: "Clean lines, bold typography, professional feel",
    gradient: "from-primary/30 to-primary/10",
    forProfessions: ["developer", "designer", "marketer", "freelancer"],
  },
  {
    id: "minimal",
    name: "Minimal Edge",
    description: "Less is more, focus on content",
    gradient: "from-slate-500/30 to-slate-500/10",
    forProfessions: ["developer", "writer", "freelancer", "student"],
  },
  {
    id: "creative",
    name: "Bold Creative",
    description: "Stand out with vibrant colors",
    gradient: "from-orange-500/30 to-orange-500/10",
    forProfessions: ["designer", "artist", "photographer"],
  },
  {
    id: "gallery",
    name: "Gallery Focus",
    description: "Image-centric with full-screen visuals",
    gradient: "from-cyan-500/30 to-cyan-500/10",
    forProfessions: ["photographer", "artist", "designer"],
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Typography-first, magazine-style",
    gradient: "from-amber-500/30 to-amber-500/10",
    forProfessions: ["writer", "marketer", "freelancer"],
  },
  {
    id: "tech",
    name: "Tech Stack",
    description: "Code-focused with terminal aesthetics",
    gradient: "from-emerald-500/30 to-emerald-500/10",
    forProfessions: ["developer"],
  },
  {
    id: "corporate",
    name: "Corporate",
    description: "Professional and business-ready",
    gradient: "from-blue-500/30 to-blue-500/10",
    forProfessions: ["marketer", "freelancer", "student"],
  },
  {
    id: "playful",
    name: "Playful",
    description: "Fun and energetic design",
    gradient: "from-pink-500/30 to-pink-500/10",
    forProfessions: ["designer", "artist", "student"],
  },
];

interface TemplatesPanelProps {
  currentTemplate: string;
  currentProfession: ProfessionType;
  onChange: (template: string) => void;
}

const TemplatesPanel = ({ currentTemplate, currentProfession, onChange }: TemplatesPanelProps) => {
  const recommendedTemplates = templates.filter((t) => t.forProfessions.includes(currentProfession));
  const otherTemplates = templates.filter((t) => !t.forProfessions.includes(currentProfession));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-display font-semibold mb-1">Templates</h2>
        <p className="text-sm text-muted-foreground">
          Templates recommended for your profession are shown first.
        </p>
      </div>

      {/* Recommended Templates */}
      <div>
        <h3 className="text-sm font-medium text-primary mb-3">Recommended for You</h3>
        <div className="space-y-3">
          {recommendedTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => onChange(template.id)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                currentTemplate === template.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/30"
              }`}
            >
              {currentTemplate === template.id && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
              <div className={`w-full h-20 rounded-lg bg-gradient-to-br ${template.gradient} mb-3`} />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-0.5">{template.name}</h3>
                  <p className="text-xs text-muted-foreground">{template.description}</p>
                </div>
                {currentTemplate === template.id && (
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Other Templates */}
      {otherTemplates.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Other Templates</h3>
          <div className="space-y-3">
            {otherTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => onChange(template.id)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all opacity-60 hover:opacity-100 ${
                  currentTemplate === template.id
                    ? "border-primary bg-primary/5 opacity-100"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <div className={`w-full h-16 rounded-lg bg-gradient-to-br ${template.gradient} mb-3`} />
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-0.5">{template.name}</h3>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                  </div>
                  {currentTemplate === template.id && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-primary">Pro tip:</span> Upgrade to unlock all templates and color customization.
        </p>
      </div>
    </div>
  );
};

export default TemplatesPanel;

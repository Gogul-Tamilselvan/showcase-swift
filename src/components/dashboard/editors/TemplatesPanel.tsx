import { Check } from "lucide-react";

const templates = [
  {
    id: "developer",
    name: "Developer Pro",
    description: "Clean, code-focused design",
    gradient: "from-primary/30 to-primary/10",
    professions: ["Software Engineer", "Full Stack", "DevOps"],
  },
  {
    id: "designer",
    name: "Creative Canvas",
    description: "Visual-first layout",
    gradient: "from-pink-500/30 to-pink-500/10",
    professions: ["UI/UX Designer", "Product Designer"],
  },
  {
    id: "minimal",
    name: "Minimal Edge",
    description: "Distraction-free and clean",
    gradient: "from-blue-500/30 to-blue-500/10",
    professions: ["Consultant", "Manager"],
  },
  {
    id: "creative",
    name: "Bold Creative",
    description: "Stand out with bold colors",
    gradient: "from-orange-500/30 to-orange-500/10",
    professions: ["Artist", "Animator"],
  },
  {
    id: "writer",
    name: "Storyteller",
    description: "Typography-focused design",
    gradient: "from-emerald-500/30 to-emerald-500/10",
    professions: ["Writer", "Journalist"],
  },
  {
    id: "marketer",
    name: "Growth Pro",
    description: "Data-driven layout",
    gradient: "from-violet-500/30 to-violet-500/10",
    professions: ["Marketing Manager", "Growth"],
  },
  {
    id: "photographer",
    name: "Gallery",
    description: "Image-centric gallery",
    gradient: "from-cyan-500/30 to-cyan-500/10",
    professions: ["Photographer", "Videographer"],
  },
  {
    id: "freelancer",
    name: "Freelance Hub",
    description: "Multi-purpose template",
    gradient: "from-amber-500/30 to-amber-500/10",
    professions: ["Freelancer", "Consultant"],
  },
];

interface TemplatesPanelProps {
  currentTemplate: string;
  onChange: (template: string) => void;
}

const TemplatesPanel = ({ currentTemplate, onChange }: TemplatesPanelProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Templates</h2>
        <p className="text-sm text-muted-foreground">
          Choose a template that fits your profession.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onChange(template.id)}
            className={`relative p-4 rounded-xl border-2 text-left transition-all ${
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
            <div className={`w-full h-16 rounded-lg bg-gradient-to-br ${template.gradient} mb-3`} />
            <h3 className="font-semibold mb-0.5">{template.name}</h3>
            <p className="text-xs text-muted-foreground mb-2">{template.description}</p>
            <div className="flex flex-wrap gap-1">
              {template.professions.map((prof) => (
                <span key={prof} className="text-xs px-2 py-0.5 bg-secondary rounded">{prof}</span>
              ))}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-primary">Pro tip:</span> Upgrade to Pro to unlock all templates.
        </p>
      </div>
    </div>
  );
};

export default TemplatesPanel;

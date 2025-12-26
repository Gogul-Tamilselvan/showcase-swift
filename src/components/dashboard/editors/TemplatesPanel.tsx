import { Check } from "lucide-react";

const templates = [
  {
    id: "developer",
    name: "Developer Pro",
    description: "Clean, code-focused design",
    gradient: "from-primary/20 to-accent/20",
  },
  {
    id: "designer",
    name: "Creative Canvas",
    description: "Visual-first layout",
    gradient: "from-accent/20 to-primary/20",
  },
  {
    id: "minimal",
    name: "Minimal Edge",
    description: "Distraction-free and clean",
    gradient: "from-muted to-secondary",
  },
  {
    id: "creative",
    name: "Bold Creative",
    description: "Stand out with bold colors",
    gradient: "from-accent/30 to-destructive/20",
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
          Choose a template that fits your style.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onChange(template.id)}
            className={`relative p-4 rounded-xl border-2 text-left transition-all ${
              currentTemplate === template.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            {currentTemplate === template.id && (
              <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Check className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div
              className={`w-full h-24 rounded-lg bg-gradient-to-br ${template.gradient} mb-3`}
            />
            <h3 className="font-semibold mb-1">{template.name}</h3>
            <p className="text-sm text-muted-foreground">{template.description}</p>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Pro tip:</span> Upgrade
          to Pro to unlock all templates and customize colors.
        </p>
      </div>
    </div>
  );
};

export default TemplatesPanel;

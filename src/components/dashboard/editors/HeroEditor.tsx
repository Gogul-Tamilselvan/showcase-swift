import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HeroData } from "@/types/portfolio";
import { getTemplateConfig } from "@/config/templateConfig";

interface HeroEditorProps {
  data: HeroData;
  onChange: (data: HeroData) => void;
  template: string;
}

const HeroEditor = ({ data, onChange, template }: HeroEditorProps) => {
  const config = getTemplateConfig(template);
  const fields = config.heroFields;

  const updateField = (field: keyof HeroData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Hero Section</h2>
        <p className="text-sm text-muted-foreground">
          This is the first thing visitors see. Make it count!
        </p>
      </div>

      <div className="space-y-4">
        {fields.name && (
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={data.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="John Developer"
            />
          </div>
        )}

        {fields.initials && (
          <div className="space-y-2">
            <Label htmlFor="initials">Avatar Initials</Label>
            <Input
              id="initials"
              value={data.avatarInitials}
              onChange={(e) => updateField("avatarInitials", e.target.value.slice(0, 2).toUpperCase())}
              placeholder="JD"
              maxLength={2}
            />
            <p className="text-xs text-muted-foreground">
              2 letters that will appear in your avatar
            </p>
          </div>
        )}

        {fields.title && (
          <div className="space-y-2">
            <Label htmlFor="title">Professional Title</Label>
            <Input
              id="title"
              value={data.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Full Stack Developer"
            />
          </div>
        )}

        {fields.subtitle && (
          <div className="space-y-2">
            <Label htmlFor="subtitle">Tagline</Label>
            <Input
              id="subtitle"
              value={data.subtitle}
              onChange={(e) => updateField("subtitle", e.target.value)}
              placeholder="Building beautiful web applications"
            />
            <p className="text-xs text-muted-foreground">
              A short description of what you do
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroEditor;

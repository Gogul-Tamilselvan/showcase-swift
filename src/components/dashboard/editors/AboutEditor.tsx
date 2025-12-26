import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { AboutData } from "@/types/portfolio";
import { getTemplateConfig } from "@/config/templateConfig";

interface AboutEditorProps {
  data: AboutData;
  onChange: (data: AboutData) => void;
  template: string;
}

const AboutEditor = ({ data, onChange, template }: AboutEditorProps) => {
  const config = getTemplateConfig(template);
  const fields = config.aboutFields;

  const updateField = (field: keyof AboutData, value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">About Me</h2>
        <p className="text-sm text-muted-foreground">
          Tell visitors about yourself and your background.
        </p>
      </div>

      <div className="space-y-4">
        {fields.description && (
          <div className="space-y-2">
            <Label htmlFor="description">Bio</Label>
            <Textarea
              id="description"
              value={data.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="I'm a passionate developer..."
              rows={5}
            />
            <p className="text-xs text-muted-foreground">
              Write 2-3 sentences about yourself
            </p>
          </div>
        )}

        {fields.location && (
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={data.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="San Francisco, CA"
            />
          </div>
        )}

        {fields.email && (
          <div className="space-y-2">
            <Label htmlFor="email">Contact Email</Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="hello@example.com"
            />
          </div>
        )}

        {fields.available && (
          <div className="flex items-center justify-between py-2">
            <div>
              <Label htmlFor="available">Available for Work</Label>
              <p className="text-xs text-muted-foreground">
                Show a green badge indicating availability
              </p>
            </div>
            <Switch
              id="available"
              checked={data.available}
              onCheckedChange={(checked) => updateField("available", checked)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutEditor;

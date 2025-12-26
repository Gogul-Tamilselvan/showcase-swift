import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SocialLinks } from "@/types/portfolio";
import { Github, Linkedin, Twitter, Globe } from "lucide-react";

interface SocialEditorProps {
  data: SocialLinks;
  onChange: (data: SocialLinks) => void;
}

const SocialEditor = ({ data, onChange }: SocialEditorProps) => {
  const updateField = (field: keyof SocialLinks, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Social Links</h2>
        <p className="text-sm text-muted-foreground">
          Connect visitors to your profiles and website.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="github" className="flex items-center gap-2">
            <Github className="w-4 h-4" />
            GitHub
          </Label>
          <Input
            id="github"
            value={data.github}
            onChange={(e) => updateField("github", e.target.value)}
            placeholder="https://github.com/username"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkedin" className="flex items-center gap-2">
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </Label>
          <Input
            id="linkedin"
            value={data.linkedin}
            onChange={(e) => updateField("linkedin", e.target.value)}
            placeholder="https://linkedin.com/in/username"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="twitter" className="flex items-center gap-2">
            <Twitter className="w-4 h-4" />
            Twitter / X
          </Label>
          <Input
            id="twitter"
            value={data.twitter}
            onChange={(e) => updateField("twitter", e.target.value)}
            placeholder="https://twitter.com/username"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website" className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Personal Website
          </Label>
          <Input
            id="website"
            value={data.website}
            onChange={(e) => updateField("website", e.target.value)}
            placeholder="https://yoursite.com"
          />
        </div>
      </div>
    </div>
  );
};

export default SocialEditor;

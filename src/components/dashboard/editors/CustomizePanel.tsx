import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

const accentColors = [
  { id: "emerald", name: "Emerald", class: "bg-emerald-500" },
  { id: "blue", name: "Blue", class: "bg-blue-500" },
  { id: "violet", name: "Violet", class: "bg-violet-500" },
  { id: "pink", name: "Pink", class: "bg-pink-500" },
  { id: "orange", name: "Orange", class: "bg-orange-500" },
  { id: "cyan", name: "Cyan", class: "bg-cyan-500" },
  { id: "rose", name: "Rose", class: "bg-rose-500" },
  { id: "amber", name: "Amber", class: "bg-amber-500" },
];

const fontOptions = [
  { id: "modern", name: "Modern", font: "font-sans", sample: "Aa" },
  { id: "elegant", name: "Elegant", font: "font-serif", sample: "Aa" },
  { id: "mono", name: "Mono", font: "font-mono", sample: "Aa" },
];

interface CustomizeData {
  accentColor: string;
  fontStyle: string;
  profileImage: string;
}

interface CustomizePanelProps {
  data: CustomizeData;
  onChange: (data: CustomizeData) => void;
}

const CustomizePanel = ({ data, onChange }: CustomizePanelProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-display font-semibold mb-1">Customize</h2>
        <p className="text-sm text-muted-foreground">
          Personalize your portfolio colors, fonts, and images.
        </p>
      </div>

      {/* Accent Color */}
      <div className="space-y-3">
        <Label>Accent Color</Label>
        <div className="grid grid-cols-4 gap-2">
          {accentColors.map((color) => (
            <button
              key={color.id}
              onClick={() => onChange({ ...data, accentColor: color.id })}
              className={`relative w-full aspect-square rounded-xl ${color.class} transition-all hover:scale-105 ${
                data.accentColor === color.id ? "ring-2 ring-offset-2 ring-offset-background ring-foreground" : ""
              }`}
              title={color.name}
            >
              {data.accentColor === color.id && (
                <Check className="absolute inset-0 m-auto w-5 h-5 text-white" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Font Style */}
      <div className="space-y-3">
        <Label>Font Style</Label>
        <div className="grid grid-cols-3 gap-2">
          {fontOptions.map((font) => (
            <button
              key={font.id}
              onClick={() => onChange({ ...data, fontStyle: font.id })}
              className={`p-4 rounded-xl border-2 transition-all ${
                data.fontStyle === font.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <span className={`text-2xl ${font.font} block mb-1`}>{font.sample}</span>
              <span className="text-xs text-muted-foreground">{font.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Profile Image URL */}
      <div className="space-y-3">
        <Label htmlFor="profileImage">Profile Image URL</Label>
        <Input
          id="profileImage"
          value={data.profileImage}
          onChange={(e) => onChange({ ...data, profileImage: e.target.value })}
          placeholder="https://example.com/your-photo.jpg"
        />
        {data.profileImage && (
          <div className="mt-2">
            <img
              src={data.profileImage}
              alt="Profile preview"
              className="w-20 h-20 rounded-xl object-cover border border-border"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        )}
        <p className="text-xs text-muted-foreground">
          Paste a direct link to your profile photo
        </p>
      </div>
    </div>
  );
};

export default CustomizePanel;

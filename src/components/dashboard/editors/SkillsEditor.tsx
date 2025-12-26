import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Skill } from "@/types/portfolio";
import { Plus, Trash2, GripVertical } from "lucide-react";

interface SkillsEditorProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

const SkillsEditor = ({ data, onChange }: SkillsEditorProps) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim()) {
      onChange([...data, { name: newSkill.trim(), level: 75 }]);
      setNewSkill("");
    }
  };

  const updateSkill = (index: number, updates: Partial<Skill>) => {
    const updated = [...data];
    updated[index] = { ...updated[index], ...updates };
    onChange(updated);
  };

  const removeSkill = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Skills</h2>
        <p className="text-sm text-muted-foreground">
          Showcase your technical skills and expertise.
        </p>
      </div>

      {/* Add new skill */}
      <div className="flex gap-2">
        <Input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Add a skill..."
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
        />
        <Button onClick={addSkill} size="icon" variant="secondary">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Skills list */}
      <div className="space-y-4">
        {data.map((skill, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border border-border bg-background"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                <Input
                  value={skill.name}
                  onChange={(e) => updateSkill(index, { name: e.target.value })}
                  className="w-40 h-8"
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeSkill(index)}
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <Label>Proficiency</Label>
                <span className="text-muted-foreground">{skill.level}%</span>
              </div>
              <Slider
                value={[skill.level]}
                onValueChange={([value]) => updateSkill(index, { level: value })}
                max={100}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          No skills added yet. Add your first skill above!
        </p>
      )}
    </div>
  );
};

export default SkillsEditor;

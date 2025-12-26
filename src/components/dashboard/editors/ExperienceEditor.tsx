import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Experience } from "@/types/portfolio";
import { Plus, Trash2 } from "lucide-react";

interface ExperienceEditorProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

const ExperienceEditor = ({ data, onChange }: ExperienceEditorProps) => {
  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: "",
      role: "",
      period: "",
      description: "",
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, updates: Partial<Experience>) => {
    onChange(
      data.map((exp) => (exp.id === id ? { ...exp, ...updates } : exp))
    );
  };

  const removeExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-1">Experience</h2>
          <p className="text-sm text-muted-foreground">
            Add your work history and education.
          </p>
        </div>
        <Button onClick={addExperience} size="sm" variant="secondary">
          <Plus className="w-4 h-4 mr-2" />
          Add
        </Button>
      </div>

      <div className="space-y-4">
        {data.map((exp) => (
          <div
            key={exp.id}
            className="p-4 rounded-lg border border-border bg-background space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Role</Label>
                    <Input
                      value={exp.role}
                      onChange={(e) =>
                        updateExperience(exp.id, { role: e.target.value })
                      }
                      placeholder="Job title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(exp.id, { company: e.target.value })
                      }
                      placeholder="Company name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Period</Label>
                  <Input
                    value={exp.period}
                    onChange={(e) =>
                      updateExperience(exp.id, { period: e.target.value })
                    }
                    placeholder="2020 - Present"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={exp.description}
                    onChange={(e) =>
                      updateExperience(exp.id, { description: e.target.value })
                    }
                    placeholder="Brief description of your role..."
                    rows={2}
                  />
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeExperience(exp.id)}
                className="ml-2 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <p className="text-center text-muted-foreground py-8">
          No experience added yet. Add your work history!
        </p>
      )}
    </div>
  );
};

export default ExperienceEditor;

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Project } from "@/types/portfolio";
import { Plus, Trash2, X, Image } from "lucide-react";

interface ProjectsEditorProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

const ProjectsEditor = ({ data, onChange }: ProjectsEditorProps) => {
  const [tagInput, setTagInput] = useState<{ [key: string]: string }>({});

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "New Project",
      description: "",
      tags: [],
      link: "",
      image: "",
    };
    onChange([...data, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    onChange(
      data.map((project) =>
        project.id === id ? { ...project, ...updates } : project
      )
    );
  };

  const removeProject = (id: string) => {
    onChange(data.filter((project) => project.id !== id));
  };

  const addTag = (projectId: string) => {
    const tag = tagInput[projectId]?.trim();
    if (tag) {
      const project = data.find((p) => p.id === projectId);
      if (project && !project.tags.includes(tag)) {
        updateProject(projectId, { tags: [...project.tags, tag] });
      }
      setTagInput({ ...tagInput, [projectId]: "" });
    }
  };

  const removeTag = (projectId: string, tagToRemove: string) => {
    const project = data.find((p) => p.id === projectId);
    if (project) {
      updateProject(projectId, {
        tags: project.tags.filter((tag) => tag !== tagToRemove),
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-1">Projects</h2>
          <p className="text-sm text-muted-foreground">
            Showcase your best work and achievements.
          </p>
        </div>
        <Button onClick={addProject} size="sm" variant="secondary">
          <Plus className="w-4 h-4 mr-2" />
          Add
        </Button>
      </div>

      <div className="space-y-4">
        {data.map((project) => (
          <div
            key={project.id}
            className="p-4 rounded-lg border border-border bg-background space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={project.title}
                    onChange={(e) =>
                      updateProject(project.id, { title: e.target.value })
                    }
                    placeholder="Project name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={project.description}
                    onChange={(e) =>
                      updateProject(project.id, { description: e.target.value })
                    }
                    placeholder="Brief project description..."
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Image className="w-4 h-4" />
                    Image URL
                  </Label>
                  <Input
                    value={project.image || ""}
                    onChange={(e) =>
                      updateProject(project.id, { image: e.target.value })
                    }
                    placeholder="https://example.com/project-image.jpg"
                  />
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-24 object-cover rounded-lg border border-border mt-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Link (optional)</Label>
                  <Input
                    value={project.link}
                    onChange={(e) =>
                      updateProject(project.id, { link: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Tags</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                      >
                        {tag}
                        <button
                          onClick={() => removeTag(project.id, tag)}
                          className="hover:text-destructive"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={tagInput[project.id] || ""}
                      onChange={(e) =>
                        setTagInput({ ...tagInput, [project.id]: e.target.value })
                      }
                      placeholder="Add tag..."
                      onKeyDown={(e) => e.key === "Enter" && addTag(project.id)}
                      className="h-8"
                    />
                    <Button
                      onClick={() => addTag(project.id)}
                      size="sm"
                      variant="secondary"
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeProject(project.id)}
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
          No projects added yet. Add your first project!
        </p>
      )}
    </div>
  );
};

export default ProjectsEditor;

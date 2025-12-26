import { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, Twitter, Globe, MapPin, Mail, ExternalLink, Terminal } from "lucide-react";

interface DeveloperPreviewProps {
  data: PortfolioData;
}

const DeveloperPreview = ({ data }: DeveloperPreviewProps) => {
  const { hero, about, skills, projects, experience, social } = data;

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section - Terminal Style */}
      <section className="p-8 md:p-12 border-b border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/30 flex items-center justify-center">
            <span className="text-3xl font-display font-bold text-emerald-400">{hero.avatarInitials}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-emerald-400">~/portfolio</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-1">{hero.name}</h1>
            <p className="text-xl text-emerald-400 font-medium mb-2">{hero.title}</p>
            <p className="text-muted-foreground">{hero.subtitle}</p>
            
            <div className="flex flex-wrap items-center gap-4 mt-4">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className="flex items-center gap-1 text-sm text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open to work
                </span>
              )}
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-2">
            {social.github && (
              <a href={social.github} className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            {social.linkedin && (
              <a href={social.linkedin} className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-emerald-500/50 hover:text-emerald-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="text-sm font-mono text-emerald-400 mb-4">// tech_stack</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div key={skill.name} className="group relative">
              <div className="px-4 py-2 bg-secondary/50 border border-border rounded-lg hover:border-emerald-500/50 transition-colors">
                <span className="font-mono text-sm">{skill.name}</span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-mono text-emerald-400">{skill.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="text-sm font-mono text-emerald-400 mb-6">// projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="p-5 bg-secondary/30 border border-border rounded-xl hover:border-emerald-500/30 transition-colors group">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                {project.link && (
                  <a href={project.link} className="text-muted-foreground hover:text-emerald-400 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-mono rounded">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="text-sm font-mono text-emerald-400 mb-6">// experience</h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">{exp.role}</h3>
                <p className="text-emerald-400 text-sm mb-1">{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="p-8 md:p-12">
        <h2 className="text-sm font-mono text-emerald-400 mb-4">// contact</h2>
        <a href={`mailto:${about.email}`} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl hover:bg-emerald-500/20 transition-colors font-mono">
          <Mail className="w-5 h-5" />
          {about.email}
        </a>
      </section>
    </div>
  );
};

export default DeveloperPreview;

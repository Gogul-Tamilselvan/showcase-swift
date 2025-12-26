import { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, Twitter, MapPin, Mail, ExternalLink, Terminal, MessageCircle } from "lucide-react";

interface DeveloperPreviewProps {
  data: PortfolioData;
}

const getTemplateStyles = (template: string) => {
  switch (template) {
    case "modern":
      return {
        accent: "emerald",
        accentClass: "text-emerald-400",
        accentBg: "bg-emerald-500/10",
        accentBorder: "border-emerald-500/30",
        gradientFrom: "from-emerald-500/20",
        gradientTo: "to-emerald-500/5",
      };
    case "minimal":
      return {
        accent: "slate",
        accentClass: "text-slate-400",
        accentBg: "bg-slate-500/10",
        accentBorder: "border-slate-500/30",
        gradientFrom: "from-slate-500/20",
        gradientTo: "to-slate-500/5",
      };
    case "tech":
      return {
        accent: "cyan",
        accentClass: "text-cyan-400",
        accentBg: "bg-cyan-500/10",
        accentBorder: "border-cyan-500/30",
        gradientFrom: "from-cyan-500/20",
        gradientTo: "to-cyan-500/5",
      };
    case "creative":
      return {
        accent: "orange",
        accentClass: "text-orange-400",
        accentBg: "bg-orange-500/10",
        accentBorder: "border-orange-500/30",
        gradientFrom: "from-orange-500/20",
        gradientTo: "to-orange-500/5",
      };
    case "corporate":
      return {
        accent: "blue",
        accentClass: "text-blue-400",
        accentBg: "bg-blue-500/10",
        accentBorder: "border-blue-500/30",
        gradientFrom: "from-blue-500/20",
        gradientTo: "to-blue-500/5",
      };
    default:
      return {
        accent: "emerald",
        accentClass: "text-emerald-400",
        accentBg: "bg-emerald-500/10",
        accentBorder: "border-emerald-500/30",
        gradientFrom: "from-emerald-500/20",
        gradientTo: "to-emerald-500/5",
      };
  }
};

const DeveloperPreview = ({ data }: DeveloperPreviewProps) => {
  const { hero, about, skills, projects, experience, social, template } = data;
  const styles = getTemplateStyles(template);

  const whatsappLink = about.whatsapp
    ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}`
    : "";

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section - Terminal Style */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${styles.gradientFrom} ${styles.gradientTo} ${styles.accentBorder} border flex items-center justify-center`}>
            <span className={`text-2xl sm:text-3xl font-display font-bold ${styles.accentClass}`}>{hero.avatarInitials}</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Terminal className={`w-4 h-4 ${styles.accentClass}`} />
              <span className={`text-xs font-mono ${styles.accentClass}`}>~/portfolio</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1">{hero.name}</h1>
            <p className={`text-lg sm:text-xl ${styles.accentClass} font-medium mb-2`}>{hero.title}</p>
            <p className="text-muted-foreground text-sm sm:text-base">{hero.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4 mt-4">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className={`flex items-center gap-1 text-sm ${styles.accentClass}`}>
                  <span className={`w-2 h-2 rounded-full bg-current animate-pulse`} />
                  Open to work
                </span>
              )}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-2">
            {social.github && (
              <a href={social.github} className={`w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:${styles.accentBorder} hover:${styles.accentClass} transition-colors`}>
                <Github className="w-5 h-5" />
              </a>
            )}
            {social.linkedin && (
              <a href={social.linkedin} className={`w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:${styles.accentBorder} hover:${styles.accentClass} transition-colors`}>
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} className={`w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:${styles.accentBorder} hover:${styles.accentClass} transition-colors`}>
                <Twitter className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm font-mono ${styles.accentClass} mb-4`}>// tech_stack</h2>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {skills.map((skill) => (
            <div key={skill.name} className="group relative">
              <div className={`px-3 sm:px-4 py-2 bg-secondary/50 border border-border rounded-lg hover:${styles.accentBorder} transition-colors`}>
                <span className="font-mono text-xs sm:text-sm">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm font-mono ${styles.accentClass} mb-6`}>// projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.id} className={`p-4 sm:p-5 bg-secondary/30 border border-border rounded-xl hover:${styles.accentBorder} transition-colors group`}>
              <div className="flex justify-between items-start mb-3">
                <h3 className={`font-semibold text-sm sm:text-base group-hover:${styles.accentClass} transition-colors`}>{project.title}</h3>
                {project.link && (
                  <a href={project.link} className={`text-muted-foreground hover:${styles.accentClass} transition-colors`}>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className={`px-2 py-1 ${styles.accentBg} ${styles.accentClass} text-xs font-mono rounded`}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm font-mono ${styles.accentClass} mb-6`}>// experience</h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="flex gap-4">
              <div className={`w-2 h-2 mt-2 rounded-full bg-current ${styles.accentClass} flex-shrink-0`} />
              <div>
                <h3 className="font-semibold text-sm sm:text-base">{exp.role}</h3>
                <p className={`${styles.accentClass} text-sm mb-1`}>{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="p-6 sm:p-8 md:p-12">
        <h2 className={`text-sm font-mono ${styles.accentClass} mb-4`}>// contact</h2>
        <div className="flex flex-wrap gap-3">
          {about.email && (
            <a href={`mailto:${about.email}`} className={`inline-flex items-center gap-2 px-4 sm:px-6 py-3 ${styles.accentBg} border ${styles.accentBorder} ${styles.accentClass} rounded-xl hover:opacity-80 transition-opacity font-mono text-sm`}>
              <Mail className="w-5 h-5" />
              <span className="hidden sm:inline">{about.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
          )}
          {about.whatsapp && (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl hover:opacity-80 transition-opacity font-mono text-sm">
              <MessageCircle className="w-5 h-5" />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">Chat</span>
            </a>
          )}
        </div>
      </section>
    </div>
  );
};

export default DeveloperPreview;

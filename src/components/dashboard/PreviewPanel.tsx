import { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, Twitter, Globe, MapPin, Mail, ExternalLink } from "lucide-react";

interface PreviewPanelProps {
  portfolioData: PortfolioData;
  previewMode: "desktop" | "mobile";
}

const PreviewPanel = ({ portfolioData, previewMode }: PreviewPanelProps) => {
  const { hero, about, skills, projects, experience, social } = portfolioData;

  return (
    <div className="flex-1 bg-muted/30 p-6 overflow-y-auto">
      <div
        className={`mx-auto bg-background rounded-2xl shadow-large overflow-hidden border border-border/50 transition-all duration-300 ${
          previewMode === "mobile" ? "max-w-[375px]" : "max-w-4xl"
        }`}
      >
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border/50">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive/60" />
            <div className="w-3 h-3 rounded-full bg-accent/60" />
            <div className="w-3 h-3 rounded-full bg-primary/60" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-background rounded-lg text-sm text-muted-foreground">
              <span>{portfolioData.subdomain}.foliofy.io</span>
            </div>
          </div>
        </div>

        {/* Portfolio Content */}
        <div className="p-6 md:p-8 space-y-12">
          {/* Hero Section */}
          <section className="text-center py-8">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full gradient-primary flex items-center justify-center shadow-glow">
              <span className="text-3xl font-bold text-primary-foreground">
                {hero.avatarInitials}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{hero.name}</h1>
            <p className="text-xl text-primary font-medium mb-2">{hero.title}</p>
            <p className="text-muted-foreground">{hero.subtitle}</p>

            {/* Quick Info */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-sm text-muted-foreground">
              {about.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className="flex items-center gap-1 text-primary">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Available for work
                </span>
              )}
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-3 mt-6">
              {social.github && (
                <a
                  href={social.github}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {social.twitter && (
                <a
                  href={social.twitter}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {social.website && (
                <a
                  href={social.website}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Globe className="w-5 h-5" />
                </a>
              )}
            </div>
          </section>

          {/* About Section */}
          <section>
            <h2 className="text-xl font-bold mb-4">About Me</h2>
            <p className="text-muted-foreground leading-relaxed">{about.description}</p>
            {about.email && (
              <a
                href={`mailto:${about.email}`}
                className="inline-flex items-center gap-2 mt-4 text-primary hover:underline"
              >
                <Mail className="w-4 h-4" />
                {about.email}
              </a>
            )}
          </section>

          {/* Skills Section */}
          <section>
            <h2 className="text-xl font-bold mb-4">Skills</h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-primary rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section>
            <h2 className="text-xl font-bold mb-4">Projects</h2>
            <div className="grid grid-cols-1 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{project.title}</h3>
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section>
            <h2 className="text-xl font-bold mb-4">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="relative pl-6 border-l-2 border-border pb-4 last:pb-0"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                  <div className="mb-1">
                    <h3 className="font-semibold">{exp.role}</h3>
                    <p className="text-primary text-sm">{exp.company}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="text-center py-8 px-4 rounded-2xl bg-muted/50">
            <h2 className="text-xl font-bold mb-2">Get In Touch</h2>
            <p className="text-muted-foreground mb-6">
              Interested in working together? Let's connect!
            </p>
            <a
              href={`mailto:${about.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 gradient-primary text-primary-foreground rounded-xl font-medium hover:shadow-glow transition-shadow"
            >
              <Mail className="w-5 h-5" />
              Send Message
            </a>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;

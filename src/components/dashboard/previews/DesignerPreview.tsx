import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, MapPin, Mail, ExternalLink, Dribbble, MessageCircle } from "lucide-react";

interface DesignerPreviewProps {
  data: PortfolioData;
}

const getTemplateStyles = (template: string) => {
  switch (template) {
    case "creative":
      return { from: "from-orange-500", to: "to-red-500", accent: "orange" };
    case "minimal":
      return { from: "from-slate-500", to: "to-gray-500", accent: "slate" };
    case "playful":
      return { from: "from-pink-500", to: "to-purple-500", accent: "pink" };
    default:
      return { from: "from-pink-500", to: "to-violet-500", accent: "pink" };
  }
};

const DesignerPreview = ({ data }: DesignerPreviewProps) => {
  const { hero, about, skills, projects, experience, social, template } = data;
  const styles = getTemplateStyles(template);

  const whatsappLink = about.whatsapp
    ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}`
    : "";

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section - Visual Focus */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${styles.from}/10 via-transparent ${styles.to}/10`} />
        <div className="relative p-6 sm:p-8 md:p-12 text-center">
          <div className={`w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 rounded-full bg-gradient-to-br ${styles.from} ${styles.to} p-1`}>
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
              <span className={`text-2xl sm:text-3xl font-display font-bold bg-gradient-to-r ${styles.from} ${styles.to} bg-clip-text text-transparent`}>{hero.avatarInitials}</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-2">{hero.name}</h1>
          <p className={`text-lg sm:text-xl bg-gradient-to-r ${styles.from} ${styles.to} bg-clip-text text-transparent font-medium mb-3`}>{hero.title}</p>
          <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm sm:text-base">{hero.subtitle}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {about.location && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                {about.location}
              </span>
            )}
            {about.available && (
              <span className={`px-3 py-1 bg-gradient-to-r ${styles.from}/20 ${styles.to}/20 text-${styles.accent}-400 text-sm rounded-full`}>
                Available for projects
              </span>
            )}
          </div>

          <div className="flex justify-center gap-3">
            {social.linkedin && (
              <a href={social.linkedin} className={`w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-${styles.accent}-500/20 hover:text-${styles.accent}-400 transition-colors`}>
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} className={`w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-${styles.accent}-500/20 hover:text-${styles.accent}-400 transition-colors`}>
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {social.website && (
              <a href={social.website} className={`w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-${styles.accent}-500/20 hover:text-${styles.accent}-400 transition-colors`}>
                <Dribbble className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills as Pills */}
      <section className="p-6 sm:p-8 md:p-12 border-t border-border">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className={`px-4 sm:px-5 py-2 bg-gradient-to-r ${styles.from}/10 ${styles.to}/10 border border-${styles.accent}-500/20 rounded-full text-sm font-medium`}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Projects - Card Grid */}
      <section className="p-6 sm:p-8 md:p-12">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-center mb-8">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <div key={project.id} className={`group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-${styles.accent}-500/30 transition-all`}>
              <div className={`aspect-[4/3] bg-gradient-to-br ${index % 2 === 0 ? `${styles.from}/20 ${styles.to}/20` : `${styles.to}/20 ${styles.from}/20`} flex items-center justify-center`}>
                <span className="text-4xl opacity-30">{project.title.charAt(0)}</span>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`font-semibold text-base sm:text-lg group-hover:text-${styles.accent}-400 transition-colors`}>{project.title}</h3>
                  {project.link && (
                    <a href={project.link} className={`text-muted-foreground hover:text-${styles.accent}-400 transition-colors`}>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs text-${styles.accent}-400`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-6 sm:p-8 md:p-12 border-t border-border">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-center mb-8">Experience</h2>
        <div className="max-w-xl mx-auto space-y-4 sm:space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="p-4 sm:p-5 rounded-2xl bg-card border border-border">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{exp.role}</h3>
                  <p className={`text-${styles.accent}-400 text-sm`}>{exp.company}</p>
                </div>
                <span className="text-xs text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="p-6 sm:p-8 md:p-12 text-center">
        <div className={`max-w-md mx-auto p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${styles.from}/10 ${styles.to}/10 border border-${styles.accent}-500/20`}>
          <h2 className="text-xl sm:text-2xl font-display font-bold mb-2">Let's Create Together</h2>
          <p className="text-muted-foreground mb-6 text-sm sm:text-base">Have a project in mind? I'd love to hear about it.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a href={`mailto:${about.email}`} className={`inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-gradient-to-r ${styles.from} ${styles.to} text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity`}>
              <Mail className="w-5 h-5" />
              Get in Touch
            </a>
            {about.whatsapp && (
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-green-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesignerPreview;

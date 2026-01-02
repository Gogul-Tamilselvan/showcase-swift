import { PortfolioData } from "@/types/portfolio";
import { Github, Linkedin, Twitter, MapPin, Mail, ExternalLink, Terminal, MessageCircle } from "lucide-react";

interface DeveloperPreviewProps {
  data: PortfolioData;
}

const getAccentStyles = (color: string) => {
  const colors: Record<string, { text: string; bg: string; border: string; gradient: string }> = {
    emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", gradient: "from-emerald-500/20 to-emerald-500/5" },
    blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", gradient: "from-blue-500/20 to-blue-500/5" },
    violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/30", gradient: "from-violet-500/20 to-violet-500/5" },
    pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30", gradient: "from-pink-500/20 to-pink-500/5" },
    orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", gradient: "from-orange-500/20 to-orange-500/5" },
    cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", gradient: "from-cyan-500/20 to-cyan-500/5" },
    rose: { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30", gradient: "from-rose-500/20 to-rose-500/5" },
    amber: { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", gradient: "from-amber-500/20 to-amber-500/5" },
  };
  return colors[color] || colors.emerald;
};

const getFontClass = (fontStyle: string) => {
  const fonts: Record<string, string> = {
    modern: "font-sans",
    elegant: "font-serif",
    mono: "font-mono",
  };
  return fonts[fontStyle] || fonts.modern;
};

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const DeveloperPreview = ({ data }: DeveloperPreviewProps) => {
  const { hero, about, skills, projects, experience, social, customize } = data;
  const accent = getAccentStyles(customize.accentColor);
  const fontClass = getFontClass(customize.fontStyle);

  const whatsappLink = about.whatsapp
    ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}`
    : "";

  return (
    <div className={`bg-background text-foreground ${fontClass} scroll-smooth`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <span className={`${accent.text} font-mono text-sm`}>~/{hero.name.toLowerCase().replace(' ', '')}</span>
          <div className="flex gap-4 text-sm">
            <button onClick={() => scrollToSection('skills')} className="text-muted-foreground hover:text-foreground transition-colors">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-foreground transition-colors">Projects</button>
            <button onClick={() => scrollToSection('experience')} className="text-muted-foreground hover:text-foreground transition-colors">Experience</button>
            <button onClick={() => scrollToSection('contact')} className={`${accent.text} hover:opacity-80 transition-opacity`}>Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {customize.profileImage ? (
            <img
              src={customize.profileImage}
              alt={hero.name}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border ${accent.border} hover:scale-105 transition-transform duration-300`}
            />
          ) : (
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${accent.gradient} border ${accent.border} flex items-center justify-center hover:scale-105 transition-transform duration-300`}>
              <span className={`text-2xl sm:text-3xl font-display font-bold ${accent.text}`}>{hero.avatarInitials}</span>
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Terminal className={`w-4 h-4 ${accent.text}`} />
              <span className={`text-xs ${accent.text}`}>~/portfolio</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1">{hero.name}</h1>
            <p className={`text-lg sm:text-xl ${accent.text} font-medium mb-2`}>{hero.title}</p>
            <p className="text-muted-foreground text-sm sm:text-base">{hero.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4 mt-4">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className={`flex items-center gap-1 text-sm ${accent.text}`}>
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                  Open to work
                </span>
              )}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-2">
            {social.github && (
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 hover:scale-110 transition-all duration-200">
                <Github className="w-5 h-5" />
              </a>
            )}
            {social.linkedin && (
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 hover:scale-110 transition-all duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-primary/50 hover:bg-primary/10 hover:scale-110 transition-all duration-200">
                <Twitter className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="skills" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm ${accent.text} mb-4`}>// tech_stack</h2>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {skills.map((skill) => (
            <div 
              key={skill.name} 
              className={`px-3 sm:px-4 py-2 bg-secondary/50 border border-border rounded-lg hover:border-primary/50 hover:bg-secondary hover:scale-105 transition-all duration-200 cursor-default`}
            >
              <span className="text-xs sm:text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm ${accent.text} mb-6`}>// projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="bg-secondary/30 border border-border rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              {project.image && (
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className={`font-semibold text-sm sm:text-base group-hover:${accent.text} transition-colors`}>{project.title}</h3>
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`text-muted-foreground hover:${accent.text} hover:scale-110 transition-all duration-200`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`px-2 py-1 ${accent.bg} ${accent.text} text-xs rounded hover:opacity-80 transition-opacity`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className={`text-sm ${accent.text} mb-6`}>// experience</h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="flex gap-4 group hover:bg-secondary/30 p-4 -m-4 rounded-xl transition-colors duration-200">
              <div className={`w-2 h-2 mt-2 rounded-full ${accent.text} bg-current flex-shrink-0 group-hover:scale-150 transition-transform duration-200`} />
              <div>
                <h3 className="font-semibold text-sm sm:text-base">{exp.role}</h3>
                <p className={`${accent.text} text-sm mb-1`}>{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-6 sm:p-8 md:p-12">
        <h2 className={`text-sm ${accent.text} mb-4`}>// contact</h2>
        <div className="flex flex-wrap gap-3">
          {about.email && (
            <a 
              href={`mailto:${about.email}`} 
              className={`inline-flex items-center gap-2 px-4 sm:px-6 py-3 ${accent.bg} border ${accent.border} ${accent.text} rounded-xl hover:opacity-80 hover:scale-105 active:scale-95 transition-all duration-200 text-sm`}
            >
              <Mail className="w-5 h-5" />
              <span className="hidden sm:inline">{about.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
          )}
          {about.whatsapp && (
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl hover:opacity-80 hover:scale-105 active:scale-95 transition-all duration-200 text-sm"
            >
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

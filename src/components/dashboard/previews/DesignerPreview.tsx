import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, MapPin, Mail, ExternalLink, Dribbble, MessageCircle } from "lucide-react";

interface DesignerPreviewProps {
  data: PortfolioData;
}

const getAccentStyles = (color: string) => {
  const colors: Record<string, { text: string; bg: string; border: string; gradient: string; from: string; to: string }> = {
    emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", gradient: "from-emerald-500/20 to-emerald-500/5", from: "from-emerald-500", to: "to-teal-500" },
    blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", gradient: "from-blue-500/20 to-blue-500/5", from: "from-blue-500", to: "to-indigo-500" },
    violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/30", gradient: "from-violet-500/20 to-violet-500/5", from: "from-violet-500", to: "to-purple-500" },
    pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30", gradient: "from-pink-500/20 to-pink-500/5", from: "from-pink-500", to: "to-rose-500" },
    orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", gradient: "from-orange-500/20 to-orange-500/5", from: "from-orange-500", to: "to-red-500" },
    cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", gradient: "from-cyan-500/20 to-cyan-500/5", from: "from-cyan-500", to: "to-blue-500" },
    rose: { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30", gradient: "from-rose-500/20 to-rose-500/5", from: "from-rose-500", to: "to-pink-500" },
    amber: { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", gradient: "from-amber-500/20 to-amber-500/5", from: "from-amber-500", to: "to-orange-500" },
  };
  return colors[color] || colors.pink;
};

const getFontClass = (fontStyle: string) => {
  const fonts: Record<string, string> = { modern: "font-sans", elegant: "font-serif", mono: "font-mono" };
  return fonts[fontStyle] || fonts.modern;
};

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const DesignerPreview = ({ data }: DesignerPreviewProps) => {
  const { hero, about, skills, projects, experience, social, customize } = data;
  const accent = getAccentStyles(customize.accentColor);
  const fontClass = getFontClass(customize.fontStyle);

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className={`bg-background text-foreground ${fontClass} scroll-smooth`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 sm:px-6 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('work')} className="text-muted-foreground hover:text-foreground transition-colors">Work</button>
          <button onClick={() => scrollToSection('experience')} className="text-muted-foreground hover:text-foreground transition-colors">Experience</button>
          <button onClick={() => scrollToSection('contact')} className={`${accent.text} hover:opacity-80 transition-opacity`}>Contact</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${accent.from}/10 via-transparent ${accent.to}/10`} />
        <div className="relative p-6 sm:p-8 md:p-12 text-center">
          {customize.profileImage ? (
            <img 
              src={customize.profileImage} 
              alt={hero.name} 
              className="w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 rounded-full object-cover border-4 border-background shadow-lg hover:scale-105 transition-transform duration-300" 
            />
          ) : (
            <div className={`w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 rounded-full bg-gradient-to-br ${accent.from} ${accent.to} p-1 hover:scale-105 transition-transform duration-300`}>
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className={`text-2xl sm:text-3xl font-display font-bold ${accent.text}`}>{hero.avatarInitials}</span>
              </div>
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-2">{hero.name}</h1>
          <p className={`text-lg sm:text-xl ${accent.text} font-medium mb-3`}>{hero.title}</p>
          <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm sm:text-base">{hero.subtitle}</p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {about.location && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <MapPin className="w-4 h-4" />{about.location}
              </span>
            )}
            {about.available && (
              <span className={`px-3 py-1 ${accent.bg} ${accent.text} text-sm rounded-full animate-pulse`}>Available for projects</span>
            )}
          </div>

          <div className="flex justify-center gap-3">
            {social.linkedin && (
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200">
                <Twitter className="w-5 h-5" />
              </a>
            )}
            {social.website && (
              <a href={social.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200">
                <Dribbble className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="p-6 sm:p-8 md:p-12 border-t border-border">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {skills.map((skill) => (
            <span 
              key={skill.name} 
              className={`px-4 sm:px-5 py-2 ${accent.bg} border ${accent.border} rounded-full text-sm font-medium hover:scale-105 hover:shadow-md transition-all duration-200 cursor-default`}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="p-6 sm:p-8 md:p-12">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-center mb-8">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {project.image ? (
                <div className="overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              ) : (
                <div className={`aspect-[4/3] bg-gradient-to-br ${index % 2 === 0 ? `${accent.from}/20 ${accent.to}/20` : `${accent.to}/20 ${accent.from}/20`} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                  <span className="text-4xl opacity-30">{project.title.charAt(0)}</span>
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`font-semibold text-base sm:text-lg group-hover:${accent.text} transition-colors`}>{project.title}</h3>
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs ${accent.text} hover:opacity-80 transition-opacity`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="p-6 sm:p-8 md:p-12 border-t border-border">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-center mb-8">Experience</h2>
        <div className="max-w-xl mx-auto space-y-4 sm:space-y-6">
          {experience.map((exp) => (
            <div 
              key={exp.id} 
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{exp.role}</h3>
                  <p className={`${accent.text} text-sm`}>{exp.company}</p>
                </div>
                <span className="text-xs text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-6 sm:p-8 md:p-12 text-center">
        <div className={`max-w-md mx-auto p-6 sm:p-8 rounded-3xl ${accent.bg} border ${accent.border}`}>
          <h2 className="text-xl sm:text-2xl font-display font-bold mb-2">Let's Create Together</h2>
          <p className="text-muted-foreground mb-6 text-sm sm:text-base">Have a project in mind? I'd love to hear about it.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a 
              href={`mailto:${about.email}`} 
              className={`inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-gradient-to-r ${accent.from} ${accent.to} text-white rounded-full font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200`}
            >
              <Mail className="w-5 h-5" />Get in Touch
            </a>
            {about.whatsapp && (
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-green-500 text-white rounded-full font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />WhatsApp
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesignerPreview;

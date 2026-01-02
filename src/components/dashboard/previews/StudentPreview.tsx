import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Github, Mail, MapPin, GraduationCap, Award, BookOpen, MessageCircle, ExternalLink } from "lucide-react";

interface StudentPreviewProps {
  data: PortfolioData;
}

const getAccentStyles = (color: string) => {
  const colors: Record<string, { text: string; bg: string; border: string; from: string; to: string }> = {
    emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", from: "from-emerald-500", to: "to-teal-500" },
    blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", from: "from-blue-500", to: "to-indigo-500" },
    violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20", from: "from-violet-500", to: "to-purple-500" },
    pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/20", from: "from-pink-500", to: "to-rose-500" },
    orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", from: "from-orange-500", to: "to-red-500" },
    cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20", from: "from-cyan-500", to: "to-blue-500" },
    rose: { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", from: "from-rose-500", to: "to-pink-500" },
    amber: { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20", from: "from-amber-500", to: "to-orange-500" },
  };
  return colors[color] || colors.rose;
};

const getFontClass = (fontStyle: string) => {
  const fonts: Record<string, string> = { modern: "font-sans", elegant: "font-serif", mono: "font-mono" };
  return fonts[fontStyle] || fonts.modern;
};

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const StudentPreview = ({ data }: StudentPreviewProps) => {
  const { hero, about, skills, projects, experience, social, customize } = data;
  const accent = getAccentStyles(customize.accentColor);
  const fontClass = getFontClass(customize.fontStyle);

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className={`bg-background text-foreground ${fontClass} scroll-smooth`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('skills')} className="text-muted-foreground hover:text-foreground transition-colors">Skills</button>
          <button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-foreground transition-colors">Projects</button>
          <button onClick={() => scrollToSection('contact')} className={`${accent.text} hover:opacity-80 transition-opacity`}>Contact</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="p-6 sm:p-8 md:p-12 text-center border-b border-border">
        <div className="relative">
          <div className={`absolute inset-0 bg-gradient-to-br ${accent.from}/5 via-transparent ${accent.to}/5 rounded-3xl`} />
          <div className="relative">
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
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">{hero.name}</h1>
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className={`w-5 h-5 ${accent.text}`} />
              <p className={`text-lg sm:text-xl ${accent.text}`}>{hero.title}</p>
            </div>
            <p className="text-muted-foreground max-w-md mx-auto mb-6 text-sm sm:text-base">{hero.subtitle}</p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-4 h-4" />{about.location}
                </span>
              )}
              {about.available && (
                <span className={`px-3 py-1 ${accent.bg} ${accent.text} text-sm rounded-full animate-pulse`}>Seeking Opportunities</span>
              )}
            </div>

            <div className="flex justify-center gap-3">
              {social.github && (
                <a 
                  href={social.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                </a>
              )}
              {social.linkedin && (
                <a 
                  href={social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              <a 
                href={`mailto:${about.email}`} 
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all duration-200"
              >
                <Mail className="w-5 h-5" />
              </a>
              {about.whatsapp && (
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 hover:scale-110 text-green-400 transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
          <BookOpen className={`w-5 h-5 ${accent.text}`} />About Me
        </h2>
        <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{about.description}</p>
      </section>

      {/* Skills */}
      <section id="skills" className="p-6 sm:p-8 md:p-12 border-b border-border bg-secondary/30">
        <h2 className="text-lg font-semibold mb-6 text-center">Skills & Technologies</h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {skills.map((skill) => (
            <div 
              key={skill.name} 
              className="px-3 sm:px-4 py-2 bg-card border border-border rounded-full hover:border-primary/50 hover:scale-105 transition-all duration-200 cursor-default"
            >
              <span className="font-medium text-xs sm:text-sm">{skill.name}</span>
              <span className={`ml-2 text-xs ${accent.text}`}>{skill.level}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <Award className={`w-5 h-5 ${accent.text}`} />Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
            >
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
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-sm sm:text-base group-hover:text-primary transition-colors">{project.title}</h3>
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
                    <span key={tag} className={`px-2 py-1 ${accent.bg} ${accent.text} text-xs rounded-lg`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <GraduationCap className={`w-5 h-5 ${accent.text}`} />Education & Experience
        </h2>
        <div className="space-y-4">
          {experience.map((exp) => (
            <div 
              key={exp.id} 
              className="p-4 sm:p-5 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{exp.role}</h3>
                  <p className={`${accent.text} text-sm`}>{exp.company}</p>
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded w-fit">{exp.period}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-6 sm:p-8 md:p-12 text-center">
        <div className={`max-w-md mx-auto p-6 sm:p-8 ${accent.bg} border ${accent.border} rounded-3xl`}>
          <GraduationCap className={`w-10 h-10 mx-auto mb-4 ${accent.text}`} />
          <h2 className="text-xl sm:text-2xl font-display font-bold mb-2">Let's Connect!</h2>
          <p className="text-muted-foreground mb-6 text-sm sm:text-base">Open to internships, collaborations, and new opportunities</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a 
              href={`mailto:${about.email}`} 
              className={`inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-gradient-to-r ${accent.from} ${accent.to} text-white rounded-full font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200`}
            >
              <Mail className="w-5 h-5" />Reach Out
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

export default StudentPreview;

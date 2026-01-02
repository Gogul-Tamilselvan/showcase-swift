import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Mail, MapPin, Star, CheckCircle, Clock, MessageCircle, ExternalLink } from "lucide-react";

interface FreelancerPreviewProps {
  data: PortfolioData;
}

const getAccentStyles = (color: string) => {
  const colors: Record<string, { text: string; bg: string; border: string; solid: string }> = {
    emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", solid: "bg-emerald-500" },
    blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", solid: "bg-blue-500" },
    violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/30", solid: "bg-violet-500" },
    pink: { text: "text-pink-400", bg: "bg-pink-500/10", border: "border-pink-500/30", solid: "bg-pink-500" },
    orange: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", solid: "bg-orange-500" },
    cyan: { text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", solid: "bg-cyan-500" },
    rose: { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/30", solid: "bg-rose-500" },
    amber: { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", solid: "bg-amber-500" },
  };
  return colors[color] || colors.blue;
};

const getFontClass = (fontStyle: string) => {
  const fonts: Record<string, string> = { modern: "font-sans", elegant: "font-serif", mono: "font-mono" };
  return fonts[fontStyle] || fonts.modern;
};

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const FreelancerPreview = ({ data }: FreelancerPreviewProps) => {
  const { hero, about, skills, projects, experience, social, customize } = data;
  const accent = getAccentStyles(customize.accentColor);
  const fontClass = getFontClass(customize.fontStyle);

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className={`bg-background text-foreground ${fontClass} scroll-smooth`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('services')} className="text-muted-foreground hover:text-foreground transition-colors">Services</button>
          <button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-foreground transition-colors">Projects</button>
          <button onClick={() => scrollToSection('contact')} className={`${accent.text} hover:opacity-80 transition-opacity`}>Hire Me</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          {customize.profileImage ? (
            <img 
              src={customize.profileImage} 
              alt={hero.name} 
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border ${accent.border} hover:scale-105 transition-transform duration-300`} 
            />
          ) : (
            <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl ${accent.bg} border ${accent.border} flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform duration-300`}>
              <span className={`text-3xl sm:text-4xl font-display font-bold ${accent.text}`}>{hero.avatarInitials}</span>
            </div>
          )}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">{hero.name}</h1>
            <p className={`text-lg sm:text-xl ${accent.text} mb-2`}>{hero.title}</p>
            <p className="text-muted-foreground mb-4 text-sm sm:text-base">{hero.subtitle}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-4 h-4" />{about.location}
                </span>
              )}
              {about.available && (
                <span className={`flex items-center gap-1 text-sm ${accent.text} animate-pulse`}>
                  <Clock className="w-4 h-4" />Available Now
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a 
                href={`mailto:${about.email}`} 
                className={`px-5 sm:px-6 py-2.5 ${accent.solid} text-white rounded-lg font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 text-sm sm:text-base`}
              >
                <Mail className="w-4 h-4" />Hire Me
              </a>
              {about.whatsapp && (
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="px-5 sm:px-6 py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2 text-sm sm:text-base"
                >
                  <MessageCircle className="w-4 h-4" />WhatsApp
                </a>
              )}
              {social.linkedin && (
                <a 
                  href={social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-2.5 border border-border rounded-lg hover:border-primary/50 hover:scale-105 transition-all duration-200 flex items-center gap-2 text-sm sm:text-base"
                >
                  <Linkedin className="w-4 h-4" />Connect
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="text-lg font-semibold mb-6 text-center">Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {skills.map((skill) => (
            <div 
              key={skill.name} 
              className={`p-3 sm:p-4 bg-card border border-border rounded-xl text-center hover:border-primary/50 hover:shadow-lg hover:scale-105 transition-all duration-200 cursor-default`}
            >
              <CheckCircle className={`w-5 sm:w-6 h-5 sm:h-6 ${accent.text} mx-auto mb-2`} />
              <p className="font-medium text-xs sm:text-sm">{skill.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="p-6 sm:p-8 md:p-12 bg-secondary/30 border-b border-border">
        <h2 className="text-lg font-semibold mb-6 text-center">Client Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div 
              key={i} 
              className="p-4 sm:p-5 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground italic mb-3">"Excellent work and communication throughout the project."</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary" />
                <div>
                  <p className="text-sm font-medium">Happy Client</p>
                  <p className="text-xs text-muted-foreground">Company Name</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="text-lg font-semibold mb-6">Recent Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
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
                    <span key={tag} className={`px-2 py-1 ${accent.bg} ${accent.text} text-xs rounded`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-6 sm:p-8 md:p-12 border-b border-border">
        <h2 className="text-lg font-semibold mb-6">Experience</h2>
        <div className="space-y-4">
          {experience.map((exp) => (
            <div 
              key={exp.id} 
              className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-lg transition-all duration-200"
            >
              <div className={`w-2 h-2 mt-2 rounded-full ${accent.solid} flex-shrink-0`} />
              <div>
                <h3 className="font-medium text-sm sm:text-base">{exp.role}</h3>
                <p className={`${accent.text} text-xs sm:text-sm`}>{exp.company} • {exp.period}</p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="p-6 sm:p-8 md:p-12 text-center">
        <h2 className="text-xl sm:text-2xl font-display font-bold mb-2">Ready to Start a Project?</h2>
        <p className="text-muted-foreground mb-6 text-sm sm:text-base">I typically respond within 24 hours</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a 
            href={`mailto:${about.email}`} 
            className={`inline-flex items-center justify-center gap-2 px-8 py-3 ${accent.solid} text-white rounded-xl font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200`}
          >
            <Mail className="w-5 h-5" />Get in Touch
          </a>
          {about.whatsapp && (
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />WhatsApp Me
            </a>
          )}
        </div>
      </section>
    </div>
  );
};

export default FreelancerPreview;

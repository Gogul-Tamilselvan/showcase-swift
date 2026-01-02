import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, Mail, MapPin, TrendingUp, BarChart3, Target, MessageCircle } from "lucide-react";

interface MarketerPreviewProps {
  data: PortfolioData;
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const MarketerPreview = ({ data }: MarketerPreviewProps) => {
  const { hero, about, skills, projects, experience, social } = data;

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className="bg-background text-foreground scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('skills')} className="text-muted-foreground hover:text-foreground transition-colors">Skills</button>
          <button onClick={() => scrollToSection('cases')} className="text-muted-foreground hover:text-foreground transition-colors">Case Studies</button>
          <button onClick={() => scrollToSection('contact')} className="text-violet-400 hover:opacity-80 transition-opacity">Contact</button>
        </div>
      </nav>

      {/* Hero with Stats */}
      <section className="p-8 md:p-12 border-b border-border">
        <div className="flex flex-col md:flex-row items-start gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-violet-400" />
              <span className="text-sm text-violet-400 font-medium">Growth Specialist</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">{hero.name}</h1>
            <p className="text-xl text-violet-400 mb-2">{hero.title}</p>
            <p className="text-muted-foreground mb-6 max-w-lg">{hero.subtitle}</p>
            
            <div className="flex items-center gap-4 mb-6">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className="px-3 py-1 bg-violet-500/10 text-violet-400 text-sm rounded-full animate-pulse">
                  Open to opportunities
                </span>
              )}
            </div>

            <div className="flex gap-3">
              {social.linkedin && (
                <a 
                  href={social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-violet-500/20 hover:text-violet-400 hover:scale-110 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {social.twitter && (
                <a 
                  href={social.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-violet-500/20 hover:text-violet-400 hover:scale-110 transition-all duration-200"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Revenue Generated", value: "$2.5M+" },
              { label: "Leads Generated", value: "50K+" },
              { label: "Campaigns Run", value: "100+" },
              { label: "ROAS Average", value: "4.2x" },
            ].map((stat) => (
              <div 
                key={stat.label} 
                className="p-4 bg-secondary/50 rounded-xl border border-border hover:border-violet-500/30 hover:bg-violet-500/5 hover:scale-105 transition-all duration-200 cursor-default"
              >
                <p className="text-2xl font-bold text-violet-400">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <Target className="w-5 h-5 text-violet-400" />
          Core Competencies
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div 
              key={skill.name} 
              className="p-4 bg-secondary/30 rounded-xl hover:bg-secondary/50 hover:scale-105 transition-all duration-200 cursor-default"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs text-violet-400">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-1000" 
                  style={{ width: `${skill.level}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <BarChart3 className="w-5 h-5 text-violet-400" />
          Case Studies
        </h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="p-6 bg-card border border-border rounded-xl hover:border-violet-500/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-lg group-hover:text-violet-400 transition-colors">{project.title}</h3>
                <span className="px-2 py-1 bg-violet-500/10 text-violet-400 text-xs rounded">Case Study</span>
              </div>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              <div className="flex items-center gap-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-sm text-violet-400 hover:opacity-80 transition-opacity">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="p-8 md:p-12 border-b border-border">
        <h2 className="text-lg font-semibold mb-6">Career Timeline</h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div 
              key={exp.id} 
              className="flex gap-4 group hover:bg-secondary/30 p-4 -m-4 rounded-xl transition-colors duration-200"
            >
              <div className="w-3 h-3 mt-1.5 rounded-full bg-violet-500 flex-shrink-0 group-hover:scale-150 transition-transform duration-200" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold">{exp.role}</h3>
                  <span className="text-xs text-muted-foreground">{exp.period}</span>
                </div>
                <p className="text-violet-400 text-sm mb-1">{exp.company}</p>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-8 md:p-12 text-center">
        <h2 className="text-2xl font-display font-bold mb-2">Ready to Scale?</h2>
        <p className="text-muted-foreground mb-6">Let's discuss how I can help grow your business</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={`mailto:${about.email}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
            Let's Talk Growth
          </a>
          {about.whatsapp && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          )}
        </div>
      </section>
    </div>
  );
};

export default MarketerPreview;

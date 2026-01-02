import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, Mail, MapPin, BookOpen, Quote, MessageCircle } from "lucide-react";

interface WriterPreviewProps {
  data: PortfolioData;
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const WriterPreview = ({ data }: WriterPreviewProps) => {
  const { hero, about, skills, projects, experience, social } = data;

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className="bg-[#faf9f6] text-[#1a1a1a] min-h-[600px] scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-[#faf9f6]/80 backdrop-blur-md border-b border-[#e5e5e5] px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('works')} className="text-[#888] hover:text-[#1a1a1a] transition-colors">Works</button>
          <button onClick={() => scrollToSection('experience')} className="text-[#888] hover:text-[#1a1a1a] transition-colors">Experience</button>
          <button onClick={() => scrollToSection('contact')} className="text-amber-600 hover:opacity-80 transition-opacity">Contact</button>
        </div>
      </nav>

      {/* Editorial Header */}
      <header className="p-8 md:p-12 border-b border-[#e5e5e5]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4">Writer & Storyteller</p>
          <h1 className="text-4xl md:text-6xl font-serif font-normal mb-4 leading-tight">{hero.name}</h1>
          <p className="text-xl text-[#666] font-serif italic">{hero.subtitle}</p>
          
          <div className="flex items-center justify-center gap-6 mt-6">
            {about.location && (
              <span className="flex items-center gap-1 text-sm text-[#888] hover:text-[#1a1a1a] transition-colors">
                <MapPin className="w-4 h-4" />
                {about.location}
              </span>
            )}
            <div className="flex gap-4">
              {social.twitter && (
                <a 
                  href={social.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#888] hover:text-amber-600 hover:scale-110 transition-all duration-200"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {social.linkedin && (
                <a 
                  href={social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#888] hover:text-amber-600 hover:scale-110 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* About - Pull Quote Style */}
      <section className="p-8 md:p-16">
        <div className="max-w-2xl mx-auto">
          <Quote className="w-10 h-10 text-amber-500/30 mb-4" />
          <p className="text-xl md:text-2xl font-serif leading-relaxed text-[#333] mb-4">
            {about.description}
          </p>
          {about.available && (
            <p className="text-amber-600 font-medium animate-pulse">Currently accepting new projects.</p>
          )}
        </div>
      </section>

      {/* Writing Expertise */}
      <section className="p-8 md:p-12 bg-[#f5f4f1]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#888] mb-6 text-center">Expertise</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <span 
                key={skill.name} 
                className="px-6 py-2 border border-[#ddd] text-sm font-medium hover:border-amber-600 hover:text-amber-600 hover:scale-105 transition-all duration-200 cursor-default"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section id="works" className="p-8 md:p-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#888] mb-8 text-center">Selected Works</h2>
          <div className="space-y-8">
            {projects.map((project, index) => (
              <article 
                key={project.id} 
                className="border-b border-[#e5e5e5] pb-8 last:border-0 group hover:bg-[#f5f4f1]/50 p-4 -m-4 rounded-lg transition-colors duration-200"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl font-serif text-amber-500/50 group-hover:text-amber-500 transition-colors">{String(index + 1).padStart(2, '0')}</span>
                  <div className="flex-1">
                    {project.link ? (
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-serif mb-2 hover:text-amber-600 transition-colors inline-block"
                      >
                        {project.title} →
                      </a>
                    ) : (
                      <h3 className="text-xl font-serif mb-2 group-hover:text-amber-600 transition-colors">{project.title}</h3>
                    )}
                    <p className="text-[#666] mb-3">{project.description}</p>
                    <div className="flex gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs text-amber-600">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience - Timeline */}
      <section id="experience" className="p-8 md:p-12 bg-[#f5f4f1]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#888] mb-8 text-center">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div 
                key={exp.id} 
                className="flex gap-6 group hover:bg-white/50 p-4 -m-4 rounded-lg transition-colors duration-200"
              >
                <div className="w-24 flex-shrink-0 text-right">
                  <span className="text-sm text-[#888]">{exp.period}</span>
                </div>
                <div className="border-l-2 border-amber-500/30 group-hover:border-amber-500 pl-6 transition-colors duration-200">
                  <h3 className="font-medium mb-1">{exp.role}</h3>
                  <p className="text-amber-600 text-sm mb-1">{exp.company}</p>
                  <p className="text-sm text-[#666]">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-8 md:p-16 text-center">
        <BookOpen className="w-8 h-8 mx-auto mb-4 text-amber-500/50" />
        <h2 className="text-2xl font-serif mb-2">Let's Write Your Story</h2>
        <p className="text-[#666] mb-6">Available for freelance projects and collaborations</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={`mailto:${about.email}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#1a1a1a] text-white hover:bg-amber-600 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Mail className="w-5 h-5" />
            Get in Touch
          </a>
          {about.whatsapp && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-green-600 text-white hover:bg-green-700 hover:scale-105 active:scale-95 transition-all duration-200"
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

export default WriterPreview;

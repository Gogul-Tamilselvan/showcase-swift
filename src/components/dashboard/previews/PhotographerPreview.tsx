import { PortfolioData } from "@/types/portfolio";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";

interface PhotographerPreviewProps {
  data: PortfolioData;
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const PhotographerPreview = ({ data }: PhotographerPreviewProps) => {
  const { hero, about, projects, social } = data;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className="bg-black text-white min-h-[600px] scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 bg-black/80 backdrop-blur-md border-b border-gray-800 px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-white transition-colors">Gallery</button>
          <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors">About</button>
          <button onClick={() => scrollToSection('contact')} className="text-cyan-400 hover:opacity-80 transition-opacity">Contact</button>
        </div>
      </nav>

      {/* Full-width Gallery Hero */}
      <section className="relative">
        <div className="grid grid-cols-3 gap-1">
          {projects.slice(0, 6).map((project, i) => (
            <div
              key={project.id}
              onClick={() => project.image && setSelectedImage(project.image)}
              className={`aspect-square ${i === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden cursor-pointer group`}
            >
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-cyan-900/30 to-slate-900 group-hover:from-cyan-900/50 transition-colors duration-300" />
              )}
            </div>
          ))}
        </div>
        
        {/* Overlay Info */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">{hero.name}</h1>
            <p className="text-xl text-cyan-400 mb-2">{hero.title}</p>
            <p className="text-gray-400 max-w-lg">{hero.subtitle}</p>
            
            <div className="flex items-center gap-6 mt-4">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              <div className="flex gap-3">
                {social.twitter && (
                  <a 
                    href={social.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-200"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="p-8 md:p-12 border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-gray-300 leading-relaxed">{about.description}</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="gallery" className="p-4">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 text-center mb-6">Portfolio</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => project.image && setSelectedImage(project.image)}
              className={`relative group cursor-pointer overflow-hidden ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`${index === 0 ? 'aspect-[4/3]' : 'aspect-square'} w-full object-cover group-hover:scale-110 transition-transform duration-500`}
                />
              ) : (
                <div className={`${index === 0 ? 'aspect-[4/3]' : 'aspect-square'} bg-gradient-to-br from-cyan-900/20 to-slate-800 group-hover:from-cyan-900/40 transition-colors duration-300`} />
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold text-lg mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-300">{project.tags.join(' • ')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="p-8 md:p-12 text-center border-t border-gray-800">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Get in Touch</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={`mailto:${about.email}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-cyan-400 text-cyan-400 rounded-none hover:bg-cyan-400 hover:text-black hover:scale-105 active:scale-95 transition-all duration-200 font-medium"
          >
            <Mail className="w-5 h-5" />
            Contact Me
          </a>
          {about.whatsapp && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-green-400 text-green-400 rounded-none hover:bg-green-400 hover:text-black hover:scale-105 active:scale-95 transition-all duration-200 font-medium"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <img 
            src={selectedImage} 
            alt="Full size" 
            className="max-w-full max-h-full object-contain animate-scale-in"
          />
          <button 
            className="absolute top-4 right-4 text-white text-4xl hover:opacity-70 transition-opacity"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default PhotographerPreview;

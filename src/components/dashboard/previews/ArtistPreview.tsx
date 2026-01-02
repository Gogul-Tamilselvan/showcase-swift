import { PortfolioData } from "@/types/portfolio";
import { Twitter, Mail, MapPin, Sparkles, MessageCircle } from "lucide-react";
import { useState } from "react";

interface ArtistPreviewProps {
  data: PortfolioData;
}

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth' });
};

const ArtistPreview = ({ data }: ArtistPreviewProps) => {
  const { hero, about, skills, projects, social } = data;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const whatsappLink = about.whatsapp ? `https://wa.me/${about.whatsapp.replace(/[^0-9]/g, "")}` : "";

  return (
    <div className="bg-[#0f0f0f] text-white min-h-[600px] scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-20 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-gray-800 px-4 py-3">
        <div className="flex items-center justify-center gap-6 text-sm">
          <button onClick={() => scrollToSection('gallery')} className="text-gray-400 hover:text-white transition-colors">Gallery</button>
          <button onClick={() => scrollToSection('commission')} className="text-orange-400 hover:opacity-80 transition-opacity">Commission</button>
        </div>
      </nav>

      {/* Artistic Hero */}
      <section className="relative p-8 md:p-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-rose-500/10" />
        <div className="absolute top-10 right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-rose-500/20 rounded-full blur-[80px] animate-pulse" />
        
        <div className="relative text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-orange-500 via-rose-500 to-violet-500 p-1 hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full rounded-full bg-[#0f0f0f] flex items-center justify-center">
              <span className="text-4xl font-display font-bold">{hero.avatarInitials}</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-3 bg-gradient-to-r from-orange-400 via-rose-400 to-violet-400 bg-clip-text text-transparent">
            {hero.name}
          </h1>
          <p className="text-xl text-orange-400 mb-2">{hero.title}</p>
          <p className="text-gray-400 max-w-md mx-auto mb-6">{hero.subtitle}</p>
          
          <div className="flex items-center justify-center gap-6">
            {about.location && (
              <span className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-300 transition-colors">
                <MapPin className="w-4 h-4" />
                {about.location}
              </span>
            )}
            {about.available && (
              <span className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-orange-500/20 to-rose-500/20 border border-orange-500/30 rounded-full text-sm text-orange-400 animate-pulse">
                <Sparkles className="w-4 h-4" />
                Open for Commissions
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Art Mediums */}
      <section className="p-8 md:p-12 border-t border-gray-800">
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className="px-5 py-2 bg-gradient-to-r from-orange-500/10 to-rose-500/10 border border-orange-500/20 rounded-full text-sm hover:border-orange-500/50 hover:scale-105 transition-all duration-200 cursor-default"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="p-4 md:p-8">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 text-center mb-6">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => project.image && setSelectedImage(project.image)}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="aspect-square w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="aspect-square bg-gradient-to-br from-orange-900/30 via-rose-900/20 to-violet-900/30 group-hover:from-orange-900/50 transition-colors duration-300" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="text-sm text-gray-400">{project.tags.join(' • ')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commission Info */}
      <section id="commission" className="p-8 md:p-12 border-t border-gray-800">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 flex items-center justify-center hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
          <h2 className="text-2xl font-display font-bold mb-2">Commission a Piece</h2>
          <p className="text-gray-400 mb-6">Custom artwork tailored to your vision. DM or email for pricing.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {social.twitter && (
              <a 
                href={social.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full font-medium hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Twitter className="w-5 h-5" />
                Twitter DM
              </a>
            )}
            <a 
              href={`mailto:${about.email}`} 
              className="px-6 py-3 border border-orange-500/50 text-orange-400 rounded-full font-medium hover:bg-orange-500/10 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
            {about.whatsapp && (
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer" 
                className="px-6 py-3 border border-green-500/50 text-green-400 rounded-full font-medium hover:bg-green-500/10 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            )}
          </div>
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
            className="max-w-full max-h-full object-contain"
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

export default ArtistPreview;

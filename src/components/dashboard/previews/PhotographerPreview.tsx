import { PortfolioData } from "@/types/portfolio";
import { Instagram, Mail, MapPin } from "lucide-react";

interface PhotographerPreviewProps {
  data: PortfolioData;
}

const PhotographerPreview = ({ data }: PhotographerPreviewProps) => {
  const { hero, about, projects, social } = data;

  return (
    <div className="bg-black text-white min-h-[600px]">
      {/* Full-width Gallery Hero */}
      <section className="relative">
        <div className="grid grid-cols-3 gap-1">
          {projects.slice(0, 6).map((project, i) => (
            <div
              key={project.id}
              className={`aspect-square ${i === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden`}
            >
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-cyan-900/30 to-slate-900" />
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
                <span className="flex items-center gap-1 text-sm text-gray-400">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              <div className="flex gap-3">
                {social.twitter && (
                  <a href={social.twitter} className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="p-8 md:p-12 border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-gray-300 leading-relaxed">{about.description}</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="p-4">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 text-center mb-6">Portfolio</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`relative group cursor-pointer overflow-hidden ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={`${index === 0 ? 'aspect-[4/3]' : 'aspect-square'} w-full object-cover`}
                />
              ) : (
                <div className={`${index === 0 ? 'aspect-[4/3]' : 'aspect-square'} bg-gradient-to-br from-cyan-900/20 to-slate-800`} />
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-center p-4">
                  <h3 className="font-semibold text-lg mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-300">{project.tags.join(' • ')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="p-8 md:p-12 text-center border-t border-gray-800">
        <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Get in Touch</h2>
        <a
          href={`mailto:${about.email}`}
          className="inline-flex items-center gap-2 px-8 py-3 border border-cyan-400 text-cyan-400 rounded-none hover:bg-cyan-400 hover:text-black transition-colors font-medium"
        >
          <Mail className="w-5 h-5" />
          Contact Me
        </a>
      </section>
    </div>
  );
};

export default PhotographerPreview;

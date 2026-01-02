import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, Instagram, Dribbble, MapPin, Mail, Download, ExternalLink, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface UIUXDesignerPreviewProps {
  data: PortfolioData;
}

const UIUXDesignerPreview = ({ data }: UIUXDesignerPreviewProps) => {
  const { hero, about, skills, projects, social, customize } = data;
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentService, setCurrentService] = useState(0);

  // Services data
  const services = [
    { icon: "🎨", title: "UI/UX", description: "Creating intuitive and visually appealing designs that enhance user experience." },
    { icon: "💻", title: "Web Design", description: "Designing responsive and engaging websites tailored to user needs." },
    { icon: "📱", title: "App Design", description: "Crafting seamless and user-friendly mobile app interfaces." },
    { icon: "📐", title: "Prototyping & Wireframing", description: "Building interactive prototypes and structured wireframes for better design flow." },
  ];

  // Sample testimonials
  const testimonials = [
    { name: "Huda Samer", role: "CEO", text: "Sara did an amazing job designing a user-friendly and intuitive experience for our project. Her attention to detail and creativity made a huge difference!" },
    { name: "Ahmed Hassan", role: "CTO", text: "Working with this designer was a pleasure. They understood our vision and delivered beyond expectations." },
  ];

  const visibleServices = services.slice(currentService, currentService + 4);

  return (
    <div className="bg-[#1a0a2e] text-white min-h-screen font-sans">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 max-w-6xl mx-auto">
        <div className="text-lg sm:text-xl font-bold">≡</div>
        <div className="hidden md:flex items-center gap-4 lg:gap-8 text-sm">
          <a href="#" className="text-white border-b-2 border-purple-500 pb-1">Home</a>
          <a href="#services" className="text-gray-300 hover:text-white transition">Services</a>
          <a href="#projects" className="text-gray-300 hover:text-white transition">Our Works</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white transition">Reviews</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition">Contact Us</a>
        </div>
        <a href="#contact" className="bg-gradient-to-r from-purple-600 to-pink-500 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium hover:opacity-90 transition">
          Contact Us
        </a>
      </nav>

      {/* Hero Section */}
      <section className="px-4 sm:px-6 py-8 sm:py-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          {/* Mobile: Image first */}
          <div className="relative order-1 md:order-2">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 to-pink-500/30 rounded-2xl sm:rounded-3xl blur-3xl" />
            {customize.profileImage ? (
              <img 
                src={customize.profileImage} 
                alt={hero.name}
                className="relative w-full max-w-[280px] sm:max-w-md mx-auto rounded-2xl sm:rounded-3xl object-cover aspect-square"
              />
            ) : (
              <div className="relative w-full max-w-[280px] sm:max-w-md mx-auto rounded-2xl sm:rounded-3xl bg-gradient-to-br from-purple-600 to-pink-500 aspect-square flex items-center justify-center">
                <span className="text-4xl sm:text-6xl font-bold">{hero.avatarInitials}</span>
              </div>
            )}
          </div>

          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-gray-400 text-xs sm:text-sm mb-2">WELCOME TO MY WORLD ✨</p>
            <p className="text-gray-300 text-sm sm:text-base mb-1">Hi, I'm <span className="text-white font-semibold">{hero.name}</span></p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{hero.title}</span>
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6 max-w-md mx-auto md:mx-0">{hero.subtitle}</p>
            
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4 sm:mb-6 justify-center md:justify-start">
              <a href="#projects" className="bg-white text-black px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:bg-gray-100 transition">
                My Projects
              </a>
              <a href="#" className="border border-gray-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:border-white transition flex items-center justify-center gap-2">
                <Download className="w-3 h-3 sm:w-4 sm:h-4" /> Download CV
              </a>
            </div>

            <div className="flex gap-2 sm:gap-3 justify-center md:justify-start">
              {social.linkedin && (
                <a href={social.linkedin} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition">
                  <Linkedin className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              )}
              {social.twitter && (
                <a href={social.twitter} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition">
                  <Twitter className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              )}
              {social.website && (
                <a href={social.website} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition">
                  <Dribbble className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              )}
              {social.github && (
                <a href={social.github} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition">
                  <Instagram className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">About me</h2>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">{about.description}</p>
        
        <div className="flex items-start sm:items-center justify-center gap-2 text-purple-400 text-xs sm:text-sm mb-6 sm:mb-8 px-2">
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 sm:mt-0">+</span>
          <span className="italic text-left sm:text-center">I am deeply committed to my work, investing creativity and precision into every project to ensure a unique and effective user experience.</span>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Skills</h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {skills.map((skill) => (
                <span 
                  key={skill.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-800 flex items-center justify-center text-xs sm:text-sm font-medium border border-gray-700"
                >
                  {skill.name.slice(0, 2).toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Services Section */}
      <section id="services" className="px-4 sm:px-6 py-10 sm:py-16 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-2">Services</h2>
          <p className="text-gray-400 text-xs sm:text-sm">Transforming ideas into intuitive digital experiences</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl text-center transition-all ${
                index === 1 
                  ? "bg-gradient-to-br from-purple-600 to-pink-500 text-white" 
                  : "bg-gray-800/50 border border-gray-700 hover:border-purple-500/50"
              }`}
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-4">{service.icon}</div>
              <h3 className="font-semibold text-xs sm:text-base mb-1 sm:mb-2 line-clamp-2">{service.title}</h3>
              <p className={`text-[10px] sm:text-xs line-clamp-3 ${index === 1 ? "text-white/80" : "text-gray-400"}`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
          <button 
            onClick={() => setCurrentService(Math.max(0, currentService - 1))}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-700 flex items-center justify-center hover:border-white transition"
          >
            <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <div className="flex gap-1.5 sm:gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`h-1.5 sm:h-2 rounded-full ${i === 1 ? "w-4 sm:w-6 bg-purple-500" : "w-1.5 sm:w-2 bg-gray-600"}`} />
            ))}
          </div>
          <button 
            onClick={() => setCurrentService(Math.min(services.length - 4, currentService + 1))}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition"
          >
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-4 sm:px-6 py-10 sm:py-16 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-2">My Projects</h2>
          <p className="text-gray-400 text-xs sm:text-sm px-4">Discover the projects that showcase my passion for design and innovation</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.slice(0, 6).map((project, index) => (
            <div key={project.id} className="group">
              <div className="rounded-xl sm:rounded-2xl overflow-hidden mb-3 sm:mb-4 aspect-video bg-gray-800">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${
                    index % 3 === 0 ? "from-purple-600/40 to-pink-500/40" :
                    index % 3 === 1 ? "from-blue-600/40 to-purple-500/40" :
                    "from-pink-600/40 to-orange-500/40"
                  } flex items-center justify-center`}>
                    <span className="text-3xl sm:text-4xl opacity-50">{project.title.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-xs sm:text-sm truncate">{project.title}</h3>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1 line-clamp-1">{project.description}</p>
                </div>
                {project.tags.length > 0 && (
                  <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full text-[10px] sm:text-xs flex-shrink-0">
                    {project.tags[0]}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 sm:mt-8">
          <button className="bg-gradient-to-r from-purple-600 to-pink-500 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:opacity-90 transition inline-flex items-center gap-2">
            See All <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 sm:mb-12">Testimonials</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gray-800/50 border border-gray-700"
            >
              <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500 mb-3 sm:mb-4" />
              <p className="text-gray-300 text-xs sm:text-sm mb-4 sm:mb-6 line-clamp-4">{testimonial.text}</p>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs sm:text-sm font-bold">{testimonial.name.charAt(0)}</span>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs sm:text-sm truncate">{testimonial.name}</p>
                  <p className="text-[10px] sm:text-xs text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8">
          <button 
            onClick={() => setCurrentTestimonial(Math.max(0, currentTestimonial - 1))}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-700 flex items-center justify-center hover:border-white transition"
          >
            <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <div className="flex gap-1.5 sm:gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`h-1.5 sm:h-2 rounded-full ${i === 1 ? "w-4 sm:w-6 bg-purple-500" : "w-1.5 sm:w-2 bg-gray-600"}`} />
            ))}
          </div>
          <button 
            onClick={() => setCurrentTestimonial(currentTestimonial + 1)}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center hover:opacity-80 transition"
          >
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-4 sm:px-6 py-10 sm:py-16 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 sm:mb-12">Contact</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div className="text-center md:text-left">
            <div className="flex items-start gap-2 text-yellow-400 mb-3 sm:mb-4 justify-center md:justify-start">
              <span className="text-xl sm:text-2xl">●</span>
              <h3 className="text-lg sm:text-2xl font-bold text-white">Let's Create Something Amazing Together</h3>
            </div>
            <div className="w-full h-24 sm:h-32 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-xl sm:rounded-2xl hidden md:block" />
          </div>

          <form className="space-y-3 sm:space-y-4">
            <div>
              <label className="text-xs sm:text-sm text-gray-400 mb-1 block">Name</label>
              <input 
                type="text"
                placeholder={hero.name}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gray-800 border border-gray-700 focus:border-purple-500 outline-none transition text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="text-xs sm:text-sm text-gray-400 mb-1 block">Email</label>
              <input 
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gray-800 border border-gray-700 focus:border-purple-500 outline-none transition text-xs sm:text-sm"
              />
            </div>
            <div>
              <label className="text-xs sm:text-sm text-gray-400 mb-1 block">Message</label>
              <textarea 
                placeholder="Enter message"
                rows={3}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-gray-800 border border-gray-700 focus:border-purple-500 outline-none transition text-xs sm:text-sm resize-none"
              />
            </div>
            <button 
              type="submit"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-500 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-pink-600/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default UIUXDesignerPreview;

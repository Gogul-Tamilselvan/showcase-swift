import { 
  Palette, 
  Zap, 
  Globe, 
  MessageSquare, 
  BarChart3, 
  Shield,
  Smartphone,
  Layers
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Beautiful Templates",
    description: "Choose from 20+ professionally designed templates for developers, designers, and creatives.",
    color: "primary"
  },
  {
    icon: Zap,
    title: "Lightning Fast Setup",
    description: "Go from zero to published in under 5 minutes. Just fill in your details and you're live.",
    color: "accent"
  },
  {
    icon: Globe,
    title: "Custom Domains",
    description: "Use your own domain or get a free subdomain. SSL included for all portfolios.",
    color: "primary"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Every portfolio looks stunning on all devices. Responsive design is built in.",
    color: "accent"
  },
  {
    icon: MessageSquare,
    title: "Built-in Contact Form",
    description: "Let visitors reach you directly. Messages are stored in your dashboard.",
    color: "primary"
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track page views, visitor locations, and popular projects with detailed analytics.",
    color: "accent"
  },
  {
    icon: Layers,
    title: "Section Builder",
    description: "Drag and drop sections: hero, about, skills, projects, experience, and more.",
    color: "primary"
  },
  {
    icon: Shield,
    title: "SEO Optimized",
    description: "Your portfolio is built for search engines. Get discovered by recruiters and clients.",
    color: "accent"
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need to
            <span className="text-gradient-primary"> Stand Out</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Build a portfolio that impresses. Packed with features that help you showcase 
            your work professionally and get noticed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card p-6 rounded-2xl border border-border/50 hover:border-primary/30 hover:shadow-large transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color === 'primary' ? 'gradient-primary' : 'gradient-accent'} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

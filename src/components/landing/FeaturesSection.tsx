import { 
  Palette, 
  Zap, 
  Globe, 
  MessageSquare, 
  BarChart3, 
  Shield,
  Smartphone,
  Layers,
  Code,
  FileCheck
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Builder",
    description: "Create professional portfolios in under 10 minutes with our intuitive interface.",
    accent: true,
  },
  {
    icon: FileCheck,
    title: "ATS-Optimized",
    description: "Every template is designed to be recruiter-friendly and easy to scan.",
    accent: false,
  },
  {
    icon: Palette,
    title: "Beautiful Templates",
    description: "Modern, Minimal, Creative, and Corporate styles for any industry.",
    accent: false,
  },
  {
    icon: BarChart3,
    title: "Intelligent Scoring",
    description: "Get real-time feedback on how your portfolio can be improved.",
    accent: true,
  },
  {
    icon: Globe,
    title: "One-Click Publish",
    description: "Deploy your portfolio to a custom URL instantly with SEO optimization.",
    accent: false,
  },
  {
    icon: MessageSquare,
    title: "Built-in Contact Form",
    description: "Let visitors reach you directly. Messages are stored in your dashboard.",
    accent: false,
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative noise-bg">
      <div className="absolute inset-0 gradient-glow opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary border border-border rounded-full text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Everything You Need to{" "}
            <span className="text-gradient-gold">Land Your Dream Job</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our powerful suite of tools helps you create the perfect portfolio that gets you noticed.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                feature.accent 
                  ? 'bg-card border-primary/20 hover:border-primary/40 shadow-glow' 
                  : 'bg-card/50 border-border hover:border-primary/30'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${
                feature.accent ? 'gradient-primary' : 'bg-secondary'
              }`}>
                <feature.icon className={`w-6 h-6 ${feature.accent ? 'text-primary-foreground' : 'text-primary'}`} />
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

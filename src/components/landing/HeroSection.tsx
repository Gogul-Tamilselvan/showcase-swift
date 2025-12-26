import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Check } from "lucide-react";
import { Link } from "react-router-dom";

const professions = [
  "Developer",
  "Designer",
  "Photographer",
  "Writer",
  "Marketer",
  "Artist",
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden noise-bg">
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/50 border border-border rounded-full mb-8 animate-fade-up">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Build Your Professional Portfolio</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-[1.1] animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Create Stunning Portfolios with{" "}
            <span className="text-gradient-gold">Next-Gen</span>{" "}
            Portfolio Builder
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Unlock seamless portfolio creation and streamline your job search 
            experience with our intelligent portfolio building solution
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/dashboard">
              <Button variant="hero" size="xl">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Professions Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {professions.map((profession) => (
              <span
                key={profession}
                className="px-4 py-2 bg-secondary/50 border border-border rounded-full text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all cursor-pointer"
              >
                {profession}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Preview */}
        <div className="mt-8 relative animate-fade-up" style={{ animationDelay: "0.5s" }}>
          <div className="relative mx-auto max-w-5xl">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-2xl opacity-50" />
            
            {/* Browser Window Frame */}
            <div className="relative bg-card rounded-2xl shadow-large overflow-hidden border border-border">
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                  <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-lg text-sm text-muted-foreground">
                    <span>epiquio.io/builder</span>
                  </div>
                </div>
              </div>
              
              {/* Preview Content - App-like Interface */}
              <div className="flex min-h-[400px]">
                {/* Sidebar */}
                <div className="hidden md:flex w-56 border-r border-border bg-secondary/30 flex-col p-4">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-6 h-6 rounded gradient-primary" />
                    <span className="font-semibold text-sm">Epiquio</span>
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Options</div>
                  {["Templates", "Sections", "Settings", "Download"].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-1 ${i === 0 ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}>
                      <div className={`w-4 h-4 rounded ${i === 0 ? 'bg-primary/30' : 'bg-muted'}`} />
                      {item}
                    </div>
                  ))}
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-6">Portfolios</div>
                  {["# Design Portfolio", "# Dev Portfolio", "# Marketing"].map((item) => (
                    <div key={item} className="text-sm text-muted-foreground py-1.5 hover:text-foreground cursor-pointer transition-colors">
                      {item}
                    </div>
                  ))}
                </div>
                
                {/* Main Content */}
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-semibold text-lg"># Software Developer Portfolio</h3>
                      <p className="text-xs text-muted-foreground">Last edited 2 hours ago</p>
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">Score: 92%</span>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { letter: "P", title: "Personal Info", desc: "John Doe • Senior Developer" },
                      { letter: "E", title: "Experience", desc: "5 years at top tech companies" },
                      { letter: "S", title: "Skills", desc: "React, TypeScript, Node.js" },
                    ].map((item) => (
                      <div key={item.title} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-sm font-semibold text-primary">
                          {item.letter}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Right Sidebar */}
                <div className="hidden lg:block w-52 border-l border-border bg-secondary/30 p-4">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Details</div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Template</p>
                      <p className="text-sm font-medium">Modern Pro</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Format</p>
                      <p className="text-sm font-medium">PDF Ready</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Keywords</p>
                      <div className="flex flex-wrap gap-1">
                        {["React", "AWS", "Node"].map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-muted text-xs rounded">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By */}
        <div className="mt-16 text-center animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <p className="text-sm text-muted-foreground mb-6">Trusted by professionals from leading companies</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix"].map((company) => (
              <span key={company} className="text-lg font-display font-semibold">{company}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

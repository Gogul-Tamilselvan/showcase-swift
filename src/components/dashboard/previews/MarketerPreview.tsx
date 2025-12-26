import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Twitter, Mail, MapPin, TrendingUp, BarChart3, Target } from "lucide-react";

interface MarketerPreviewProps {
  data: PortfolioData;
}

const MarketerPreview = ({ data }: MarketerPreviewProps) => {
  const { hero, about, skills, projects, experience, social } = data;

  return (
    <div className="bg-background text-foreground">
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
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className="px-3 py-1 bg-violet-500/10 text-violet-400 text-sm rounded-full">
                  Open to opportunities
                </span>
              )}
            </div>

            <div className="flex gap-3">
              {social.linkedin && (
                <a href={social.linkedin} className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-violet-500/20 hover:text-violet-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {social.twitter && (
                <a href={social.twitter} className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-violet-500/20 hover:text-violet-400 transition-colors">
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
              <div key={stat.label} className="p-4 bg-secondary/50 rounded-xl border border-border">
                <p className="text-2xl font-bold text-violet-400">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <Target className="w-5 h-5 text-violet-400" />
          Core Competencies
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div key={skill.name} className="p-4 bg-secondary/30 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-xs text-violet-400">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <BarChart3 className="w-5 h-5 text-violet-400" />
          Case Studies
        </h2>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="p-6 bg-card border border-border rounded-xl hover:border-violet-500/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-lg">{project.title}</h3>
                <span className="px-2 py-1 bg-violet-500/10 text-violet-400 text-xs rounded">Case Study</span>
              </div>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              <div className="flex items-center gap-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-sm text-violet-400">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="text-lg font-semibold mb-6">Career Timeline</h2>
        <div className="space-y-6">
          {experience.map((exp) => (
            <div key={exp.id} className="flex gap-4">
              <div className="w-3 h-3 mt-1.5 rounded-full bg-violet-500 flex-shrink-0" />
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
      <section className="p-8 md:p-12 text-center">
        <h2 className="text-2xl font-display font-bold mb-2">Ready to Scale?</h2>
        <p className="text-muted-foreground mb-6">Let's discuss how I can help grow your business</p>
        <a
          href={`mailto:${about.email}`}
          className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
        >
          <Mail className="w-5 h-5" />
          Let's Talk Growth
        </a>
      </section>
    </div>
  );
};

export default MarketerPreview;

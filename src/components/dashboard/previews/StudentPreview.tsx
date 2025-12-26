import { PortfolioData } from "@/types/portfolio";
import { Linkedin, Github, Mail, MapPin, GraduationCap, Award, BookOpen } from "lucide-react";

interface StudentPreviewProps {
  data: PortfolioData;
}

const StudentPreview = ({ data }: StudentPreviewProps) => {
  const { hero, about, skills, projects, experience, social } = data;

  return (
    <div className="bg-background text-foreground">
      {/* Friendly Hero */}
      <section className="p-8 md:p-12 text-center border-b border-border">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-pink-500/5 rounded-3xl" />
          <div className="relative">
            <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <span className="text-3xl font-display font-bold text-rose-500">{hero.avatarInitials}</span>
              </div>
            </div>
            <h1 className="text-4xl font-display font-bold mb-2">{hero.name}</h1>
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-rose-400" />
              <p className="text-xl text-rose-400">{hero.title}</p>
            </div>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">{hero.subtitle}</p>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              {about.location && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {about.location}
                </span>
              )}
              {about.available && (
                <span className="px-3 py-1 bg-rose-500/10 text-rose-400 text-sm rounded-full">
                  Seeking Opportunities
                </span>
              )}
            </div>

            <div className="flex justify-center gap-3">
              {social.github && (
                <a href={social.github} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-rose-500/20 hover:text-rose-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              )}
              {social.linkedin && (
                <a href={social.linkedin} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-rose-500/20 hover:text-rose-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              <a href={`mailto:${about.email}`} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-rose-500/20 hover:text-rose-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
          <BookOpen className="w-5 h-5 text-rose-400" />
          About Me
        </h2>
        <p className="text-muted-foreground leading-relaxed">{about.description}</p>
      </section>

      {/* Skills */}
      <section className="p-8 md:p-12 border-b border-border bg-secondary/30">
        <h2 className="text-lg font-semibold mb-6 text-center">Skills & Technologies</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill) => (
            <div key={skill.name} className="px-4 py-2 bg-card border border-border rounded-full">
              <span className="font-medium text-sm">{skill.name}</span>
              <span className="ml-2 text-xs text-rose-400">{skill.level}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <Award className="w-5 h-5 text-rose-400" />
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="p-5 bg-card border border-border rounded-2xl hover:border-rose-500/30 transition-colors">
              <h3 className="font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-rose-500/10 text-rose-400 text-xs rounded-lg">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Experience */}
      <section className="p-8 md:p-12 border-b border-border">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-6">
          <GraduationCap className="w-5 h-5 text-rose-400" />
          Education & Experience
        </h2>
        <div className="space-y-4">
          {experience.map((exp) => (
            <div key={exp.id} className="p-5 bg-card border border-border rounded-2xl">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">{exp.role}</h3>
                  <p className="text-rose-400 text-sm">{exp.company}</p>
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">{exp.period}</span>
              </div>
              <p className="text-sm text-muted-foreground">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="p-8 md:p-12 text-center">
        <div className="max-w-md mx-auto p-8 bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-rose-500/20 rounded-3xl">
          <GraduationCap className="w-10 h-10 mx-auto mb-4 text-rose-400" />
          <h2 className="text-2xl font-display font-bold mb-2">Let's Connect!</h2>
          <p className="text-muted-foreground mb-6">Open to internships, collaborations, and new opportunities</p>
          <a href={`mailto:${about.email}`} className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-medium hover:opacity-90 transition-opacity">
            <Mail className="w-5 h-5" />
            Reach Out
          </a>
        </div>
      </section>
    </div>
  );
};

export default StudentPreview;

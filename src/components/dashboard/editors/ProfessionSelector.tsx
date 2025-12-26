import { ProfessionType } from "@/types/portfolio";
import { 
  Code, 
  Palette, 
  Camera, 
  PenTool, 
  TrendingUp, 
  Brush, 
  Briefcase,
  GraduationCap,
  Check
} from "lucide-react";

const professions = [
  {
    id: "developer" as ProfessionType,
    name: "Developer",
    icon: Code,
    description: "Software engineers, full-stack developers, DevOps",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    accentColor: "emerald",
    features: ["GitHub integration", "Code snippets", "Tech stack display"],
  },
  {
    id: "designer" as ProfessionType,
    name: "Designer",
    icon: Palette,
    description: "UI/UX designers, product designers, art directors",
    gradient: "from-pink-500/20 to-pink-500/5",
    accentColor: "pink",
    features: ["Dribbble showcase", "Case studies", "Design process"],
  },
  {
    id: "photographer" as ProfessionType,
    name: "Photographer",
    icon: Camera,
    description: "Photographers, videographers, cinematographers",
    gradient: "from-cyan-500/20 to-cyan-500/5",
    accentColor: "cyan",
    features: ["Full-screen gallery", "Photo grids", "Client albums"],
  },
  {
    id: "writer" as ProfessionType,
    name: "Writer",
    icon: PenTool,
    description: "Writers, journalists, content creators, copywriters",
    gradient: "from-amber-500/20 to-amber-500/5",
    accentColor: "amber",
    features: ["Writing samples", "Publications", "Blog integration"],
  },
  {
    id: "marketer" as ProfessionType,
    name: "Marketer",
    icon: TrendingUp,
    description: "Marketing managers, growth hackers, SEO specialists",
    gradient: "from-violet-500/20 to-violet-500/5",
    accentColor: "violet",
    features: ["Campaign metrics", "Case studies", "ROI highlights"],
  },
  {
    id: "artist" as ProfessionType,
    name: "Artist",
    icon: Brush,
    description: "Digital artists, illustrators, 3D artists, animators",
    gradient: "from-orange-500/20 to-orange-500/5",
    accentColor: "orange",
    features: ["Art gallery", "Commission info", "NFT showcase"],
  },
  {
    id: "freelancer" as ProfessionType,
    name: "Freelancer",
    icon: Briefcase,
    description: "Consultants, coaches, contractors, trainers",
    gradient: "from-blue-500/20 to-blue-500/5",
    accentColor: "blue",
    features: ["Services listing", "Testimonials", "Booking system"],
  },
  {
    id: "student" as ProfessionType,
    name: "Student",
    icon: GraduationCap,
    description: "Students, graduates, interns, career starters",
    gradient: "from-rose-500/20 to-rose-500/5",
    accentColor: "rose",
    features: ["Education focus", "Projects", "Certifications"],
  },
];

interface ProfessionSelectorProps {
  currentProfession: ProfessionType;
  onChange: (profession: ProfessionType) => void;
}

const ProfessionSelector = ({ currentProfession, onChange }: ProfessionSelectorProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-display font-semibold mb-1">Choose Your Profession</h2>
        <p className="text-sm text-muted-foreground">
          Select your profession to get a tailored portfolio design.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        {professions.map((profession) => {
          const isSelected = currentProfession === profession.id;
          return (
            <button
              key={profession.id}
              onClick={() => onChange(profession.id)}
              className={`w-full p-3 sm:p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-glow"
                  : "border-border hover:border-primary/30 bg-card/50"
              }`}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${profession.gradient} flex items-center justify-center flex-shrink-0`}>
                  <profession.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isSelected ? 'text-primary' : 'text-foreground'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-sm sm:text-base">{profession.name}</h3>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 line-clamp-2">{profession.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {profession.features.slice(0, 2).map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2 py-0.5 bg-secondary rounded-md text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProfessionSelector;

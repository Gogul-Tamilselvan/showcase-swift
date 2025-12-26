import { 
  Sparkles, 
  User, 
  FileText, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Link2, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LayoutTemplate,
  Phone,
  Palette,
  Image,
  PenTool
} from "lucide-react";
import { Link } from "react-router-dom";
import { getTemplateConfig } from "@/config/templateConfig";

interface DashboardSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  currentTemplate: string;
}

const allMenuItems = [
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "customize", label: "Customize", icon: Palette },
  { id: "hero", label: "Hero Section", icon: User },
  { id: "about", label: "About Me", icon: FileText },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: FolderOpen, dynamicLabel: true },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "social", label: "Social Links", icon: Link2 },
];

const bottomItems = [
  { id: "contact", label: "Contact", icon: Phone },
  { id: "settings", label: "Settings", icon: Settings },
];

const DashboardSidebar = ({
  isOpen,
  onToggle,
  activeSection,
  onSectionChange,
  currentTemplate,
}: DashboardSidebarProps) => {
  const config = getTemplateConfig(currentTemplate);
  
  // Filter menu items based on template config
  const menuItems = allMenuItems.filter(item => config.sections.includes(item.id)).map(item => {
    if (item.dynamicLabel && item.id === "projects") {
      return { ...item, label: config.projectsConfig.label };
    }
    return item;
  });

  return (
    <aside
      className={`relative bg-card border-r border-border transition-all duration-300 flex flex-col h-full lg:h-screen ${
        isOpen ? "w-full lg:w-64" : "w-16"
      }`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          {isOpen && <span className="text-lg font-display font-bold">Epiquio</span>}
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className={`text-xs font-medium text-muted-foreground mb-2 ${isOpen ? "px-3" : "text-center"}`}>
          {isOpen ? "PORTFOLIO" : "•"}
        </div>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeSection === item.id
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary text-foreground"
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-border space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeSection === item.id
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary text-foreground"
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </div>

      {/* Toggle Button - Only show on desktop */}
      <button
        onClick={onToggle}
        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border shadow-sm items-center justify-center hover:bg-secondary transition-colors"
        aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        {isOpen ? (
          <ChevronLeft className="w-4 h-4" />
        ) : (
          <ChevronRight className="w-4 h-4" />
        )}
      </button>
    </aside>
  );
};

export default DashboardSidebar;

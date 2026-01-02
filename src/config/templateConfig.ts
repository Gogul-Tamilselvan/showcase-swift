// Template-specific configuration for editor sections and fields

export interface TemplateConfig {
  id: string;
  sections: string[];
  heroFields: {
    name: boolean;
    initials: boolean;
    title: boolean;
    subtitle: boolean;
  };
  aboutFields: {
    description: boolean;
    location: boolean;
    email: boolean;
    available: boolean;
  };
  showSkills: boolean;
  showExperience: boolean;
  projectsConfig: {
    showImages: boolean;
    showTags: boolean;
    showLink: boolean;
    showDescription: boolean;
    label: string; // "Projects", "Gallery", "Portfolio", "Articles", etc.
  };
}

export const templateConfigs: Record<string, TemplateConfig> = {
  developer: {
    id: "developer",
    sections: ["templates", "customize", "hero", "about", "skills", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: true,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Projects",
    },
  },
  designer: {
    id: "designer",
    sections: ["templates", "customize", "hero", "about", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: false,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Case Studies",
    },
  },
  photographer: {
    id: "photographer",
    sections: ["templates", "customize", "hero", "about", "projects", "social", "contact", "settings"],
    heroFields: { name: true, initials: false, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: false },
    showSkills: false,
    showExperience: false,
    projectsConfig: {
      showImages: true,
      showTags: false,
      showLink: false,
      showDescription: false,
      label: "Gallery",
    },
  },
  writer: {
    id: "writer",
    sections: ["templates", "customize", "hero", "about", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: false,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Articles",
    },
  },
  marketer: {
    id: "marketer",
    sections: ["templates", "customize", "hero", "about", "skills", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: true,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Case Studies",
    },
  },
  artist: {
    id: "artist",
    sections: ["templates", "customize", "hero", "about", "projects", "social", "contact", "settings"],
    heroFields: { name: true, initials: false, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: false },
    showSkills: false,
    showExperience: false,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: false,
      label: "Artwork",
    },
  },
  freelancer: {
    id: "freelancer",
    sections: ["templates", "customize", "hero", "about", "skills", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: true,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Services",
    },
  },
  student: {
    id: "student",
    sections: ["templates", "customize", "hero", "about", "skills", "projects", "experience", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: true,
    showExperience: true,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Projects",
    },
  },
  uiuxdesigner: {
    id: "uiuxdesigner",
    sections: ["templates", "customize", "hero", "about", "skills", "projects", "social", "contact", "settings"],
    heroFields: { name: true, initials: true, title: true, subtitle: true },
    aboutFields: { description: true, location: true, email: true, available: true },
    showSkills: true,
    showExperience: false,
    projectsConfig: {
      showImages: true,
      showTags: true,
      showLink: true,
      showDescription: true,
      label: "Projects",
    },
  },
};

export const getTemplateConfig = (templateId: string): TemplateConfig => {
  return templateConfigs[templateId] || templateConfigs.developer;
};

export type PosterTheme = "obsidian" | "editorial" | "minimal";

export interface ProjectData {
  // Basic info
  projectName: string;
  projectNameEn: string;
  country: string;
  countryFlag: string;
  usage: string;
  year: string;

  // Elevator params
  units: string;
  load: string;
  speed: string;
  floors: string;
  driveType: string;
  controlType: string;

  // Description
  description: string;
  features: string[];

  // Images
  mainImage: string;
  subImages: string[];

  // Brand
  brand: string;
  brandTagline: string;

  // Poster theme
  theme: PosterTheme;
}

export const defaultData: ProjectData = {
  projectName: "Skyridge International Center",
  projectNameEn: "LANDMARK COMMERCIAL COMPLEX",
  country: "Shanghai, China",
  countryFlag: "🇨🇳",
  usage: "Commercial Complex",
  year: "2024",

  units: "12",
  load: "1600",
  speed: "6.0",
  floors: "58",
  driveType: "Gearless PMSM",
  controlType: "AI Group Control",

  description:
    "Located in the CBD, the 268-meter tower deploys high-speed gearless PMSM drives with an AI group-control algorithm, delivering efficient, silent and energy-saving vertical transportation for premium office and retail tenants.",
  features: [
    "Silent Ride",
    "30% Energy Saving",
    "AI Group Control",
    "Remote Monitoring",
    "Seismic Design",
  ],

  mainImage: "",
  subImages: [],

  brand: "ELEVATE CO.",
  brandTagline: "PROJECT CASE STUDY",

  theme: "obsidian",
};

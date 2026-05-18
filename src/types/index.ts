export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  images?: string[];
  videoUrl?: string;
  status: "completed" | "in-progress" | "archived";
  featured: boolean;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  organization: string;
  position: string;
  type: "full-time" | "freelance" | "internship" | "leadership" | "volunteer" | "organizational";
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
  logoUrl?: string;
  location?: string;
  createdAt: string;
}

export interface Research {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  venue: string;
  venueType: "journal" | "conference" | "workshop" | "preprint" | "thesis";
  year: number;
  doi?: string;
  pdfUrl?: string;
  tags: string[];
  citations?: number;
  createdAt: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  type: "certification" | "workshop" | "bootcamp" | "course" | "training";
  issuedAt: string;
  expiresAt?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateUrl?: string;
  logoUrl?: string;
  skills: string[];
  createdAt: string;
}

export interface Speakership {
  id: string;
  title: string;
  event: string;
  type: "conference" | "seminar" | "workshop" | "webinar" | "podcast" | "other";
  date: string;
  location?: string;
  description: string;
  topics: string[];
  eventUrl?: string;
  slidesUrl?: string;
  videoUrl?: string;
  bannerUrl?: string;
  images?: string[];
  attendees?: number;
  createdAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: "language" | "framework" | "tool" | "database" | "cloud" | "soft" | "other";
  proficiency: number;
  yearsOfExperience?: number;
  iconUrl?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverUrl?: string;
  tags: string[];
  category: string;
  featured: boolean;
  published: boolean;
  readingTime?: number;
  views?: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  handle?: string;
  icon?: string;
  order: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface HeroData {
  name: string;
  roles: string[];
  tagline: string;
  bio: string;
  availableForWork: boolean;
  cvUrl?: string;
}

export interface AboutData {
  bio: string;
  mission: string;
  vision: string;
  stats: { label: string; value: number; suffix?: string }[];
  interests: string[];
  values: string[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialties: string[];
  certifications: string[];
  experience: string;
  schedule: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string; // Lucide icon reference
  benefits: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  popular: boolean;
  features: string[];
  color: string;
}

export interface Transformation {
  id: string;
  memberName: string;
  achievement: string;
  duration: string;
  beforeImg: string;
  afterImg: string;
  story: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'equipment' | 'workout' | 'transform' | 'trainer';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image: string;
  location: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

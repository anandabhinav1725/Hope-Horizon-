export interface Program {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string;
  image: string;
}

export interface DonationOption {
  amount: number;
  impact: string;
}

export type ViewState = 'HOME' | 'ABOUT' | 'PROGRAMS' | 'VOLUNTEER' | 'DONATE' | 'GALLERY' | 'CONTACT';

export interface AccessibilityState {
  highContrast: boolean;
  largeText: boolean;
}
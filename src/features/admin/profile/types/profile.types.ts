export interface SocialLinks {
  linkedin: string;
  instagram: string;
  youtube: string;
  x: string;
  website: string;
}

export interface SpeakerProfile {
  fullName: string;
  professionalTitle: string;
  location: string;
  shortBio: string;
  biography: string;
  profileImage: string;
  publicEmail: string;
  bookingEmail: string;
  phone: string;
  highlights: string[];
  socialLinks: SocialLinks;
}

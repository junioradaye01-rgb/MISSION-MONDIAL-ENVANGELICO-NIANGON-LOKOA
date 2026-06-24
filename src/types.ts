export interface CultService {
  id: string;
  name: string;
  day: string;
  time: string;
  description: string;
  iconName: string;
}

export interface SocialLink {
  platform: string;
  name: string;
  url: string;
  iconName: string;
  colorClass: string;
  bgColorClass: string;
  username: string;
}

export interface AppointmentRequest {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  reason: string;
  customMessage?: string;
}

export interface ContactMessage {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  tag: 'cult' | 'fondation' | 'youth' | 'prayer';
}

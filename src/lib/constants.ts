import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const COMPANY_INFO = {
  name: 'MIACOOK LLC',
  address: '1001 S MAIN ST, STE 600, KALISPELL, MT 59901-1498',
  domain: 'essencedrecipes.com',
  email: 'contact@essencedrecipes.com',
  phone: '+1 (406) 555-0123', // Placeholder if needed
};

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  PRICING: '/pricing',
  PORTFOLIO: '/portfolio',
  BLOG: '/blog',
  CONTACT: '/contact',
  PRIVACY: '/privacy-policy',
  TERMS: '/terms-conditions',
  REFUND: '/refund-policy',
  COOKIE: '/cookie-policy',
};

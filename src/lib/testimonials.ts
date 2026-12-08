// Filled in when J.S. Tours sends them. Sections that use these stay hidden while the lists are empty.
// Photos go in /public/images/... and must be real photos (never AI-made), at least 2400px on the long edge.

export type Testimonial = {
  name: string;
  city: string;
  year: string;
  quote: string;
  photo?: string; // e.g. "/images/testimonials/ahmed.jpg"
  video?: string; // YouTube URL
};

export const testimonials: Testimonial[] = [];

export type Photo = { src: string; alt: string; width: number; height: number };

export const groupPhotos: Photo[] = [];
export const officePhotos: Photo[] = [];

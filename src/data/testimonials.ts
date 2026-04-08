export type Testimonial = {
  id: string
  name: string
  role: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Maya Chen',
    role: 'Brand Director',
    quote: 'Kaif’s work feels premium and intentional. The systems they built made our brand consistent across every touchpoint.',
  },
  {
    id: 't2',
    name: 'Jordan Patel',
    role: 'Product Lead',
    quote: 'The UI design and motion guidance were spot-on. Our team shipped faster because the design system was clear and usable.',
  },
  {
    id: 't3',
    name: 'Sofia Romero',
    role: 'Creative Producer',
    quote: 'The illustration direction elevated the campaign. Every asset looked cohesive, vibrant, and truly “us”.',
  },
  {
    id: 't4',
    name: 'Ethan Brooks',
    role: 'Marketing Manager',
    quote: 'From concepts to templates, the social creative brought immediate clarity. Engagement improved and the visuals stayed on-brand.',
  },
] 


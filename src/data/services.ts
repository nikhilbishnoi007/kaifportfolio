export type ServiceCategory = 'Branding' | 'UI Design' | 'Illustration' | 'Social Media'

export type Service = {
  title: string
  description: string
  category: ServiceCategory
}

export const services: Service[] = [
  {
    title: 'Branding & Identity Systems',
    description: 'Logos, visual language, and brand guidelines crafted to feel premium and consistent.',
    category: 'Branding',
  },
  {
    title: 'UI Design for Digital Products',
    description: 'Design systems, responsive interfaces, and pixel-perfect UI that converts.',
    category: 'UI Design',
  },
  {
    title: 'Illustration & Visual Storytelling',
    description: 'Custom illustrations and art direction that add personality to every campaign.',
    category: 'Illustration',
  },
  {
    title: 'Social Media Creative',
    description: 'Scroll-stopping templates and campaign visuals built for clarity and engagement.',
    category: 'Social Media',
  },
]


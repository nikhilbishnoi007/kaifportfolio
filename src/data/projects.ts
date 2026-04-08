import branding1 from '../assets/project-branding-1.svg'
import branding2 from '../assets/project-branding-2.svg'
import ui1 from '../assets/project-ui-1.svg'
import ui2 from '../assets/project-ui-2.svg'
import ill1 from '../assets/project-illustration-1.svg'
import ill2 from '../assets/project-illustration-2.svg'
import social1 from '../assets/project-social-1.svg'
import social2 from '../assets/project-social-2.svg'

export type ProjectCategory = 'Branding' | 'UI Design' | 'Illustration' | 'Social Media'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  year: string
  imageUrl: string
}

export const projectCategories: ProjectCategory[] = ['Branding', 'UI Design', 'Illustration', 'Social Media']

export const projects: Project[] = [
  {
    id: 'branding-1',
    title: 'Branding System: Aurelia',
    category: 'Branding',
    description: 'Logo suite, visual language, and guidelines designed for clarity and scale.',
    year: '2026',
    imageUrl: branding1,
  },
  {
    id: 'branding-2',
    title: 'Identity Refresh: Northline',
    category: 'Branding',
    description: 'Premium redesign with typography rules, color system, and asset templates.',
    year: '2025',
    imageUrl: branding2,
  },
  {
    id: 'ui-1',
    title: 'UI Kit: Lumen Commerce',
    category: 'UI Design',
    description: 'Pixel-perfect components, accessibility-first states, and motion guidelines.',
    year: '2026',
    imageUrl: ui1,
  },
  {
    id: 'ui-2',
    title: 'Design System: Atlas',
    category: 'UI Design',
    description: 'Scalable system for product teams, built around consistency and speed.',
    year: '2025',
    imageUrl: ui2,
  },
  {
    id: 'ill-1',
    title: 'Illustration Set: Bloom Stories',
    category: 'Illustration',
    description: 'Custom art direction with a cohesive palette across campaign pieces.',
    year: '2026',
    imageUrl: ill1,
  },
  {
    id: 'ill-2',
    title: 'Art Direction: Field Notes',
    category: 'Illustration',
    description: 'Visual storytelling for launches with expressive, premium character.',
    year: '2024',
    imageUrl: ill2,
  },
  {
    id: 'social-1',
    title: 'Campaign Creative: Wave Social',
    category: 'Social Media',
    description: 'Template system and motion-ready layouts for fast, on-brand publishing.',
    year: '2026',
    imageUrl: social1,
  },
  {
    id: 'social-2',
    title: 'Template Pack: Glow Posts',
    category: 'Social Media',
    description: 'Scroll-stopping layouts for engagement with consistent composition rules.',
    year: '2025',
    imageUrl: social2,
  },
]


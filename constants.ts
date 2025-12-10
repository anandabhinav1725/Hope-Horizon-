import { Program, TeamMember, Testimonial, DonationOption } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'edu-01',
    title: 'Education for All',
    description: 'Providing quality education and resources to underprivileged children in remote rural areas.',
    fullDescription: 'Our Education for All initiative builds schools, provides textbooks, and trains teachers in rural communities where access to quality education is scarce. We believe every child deserves the chance to learn and dream.',
    image: 'https://picsum.photos/seed/education/800/600',
    stats: [
      { label: 'Schools Built', value: '12' },
      { label: 'Students Enrolled', value: '4,500+' }
    ]
  },
  {
    id: 'hunger-01',
    title: 'Zero Hunger Initiative',
    description: 'Combating malnutrition through daily meal programs and sustainable agriculture workshops.',
    fullDescription: 'We operate daily soup kitchens and school meal programs to ensure no child goes to bed hungry. Additionally, we teach families urban farming techniques to provide long-term food security.',
    image: 'https://picsum.photos/seed/hunger/800/600',
    stats: [
      { label: 'Meals Served', value: '1.2M' },
      { label: 'Families Supported', value: '850' }
    ]
  },
  {
    id: 'env-01',
    title: 'Green Earth Project',
    description: 'Tree planting drives and plastic recycling campaigns to protect our planet for future generations.',
    fullDescription: 'From massive reforestation events to community cleanup drives, the Green Earth Project empowers locals to take charge of their environment. We also run recycling centers that employ marginalized youth.',
    image: 'https://picsum.photos/seed/nature/800/600',
    stats: [
      { label: 'Trees Planted', value: '50k' },
      { label: 'Waste Recycled', value: '200 tons' }
    ]
  }
];

export const TEAM: TeamMember[] = [
  { id: 't1', name: 'Sarah Jenkins', role: 'Founder & CEO', image: 'https://picsum.photos/seed/p1/300/300' },
  { id: 't2', name: 'David Okafor', role: 'Head of Operations', image: 'https://picsum.photos/seed/p2/300/300' },
  { id: 't3', name: 'Priya Patel', role: 'Volunteer Coordinator', image: 'https://picsum.photos/seed/p3/300/300' },
  { id: 't4', name: 'Marco Diaz', role: 'Finance Director', image: 'https://picsum.photos/seed/p4/300/300' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 'tm1', text: "Hope Horizon gave my daughter the books she needed to finish school. Now she is the first in our family to go to college.", author: "Maria G.", role: "Beneficiary", image: "https://picsum.photos/seed/tm1/100/100" },
  { id: 'tm2', text: "Volunteering here changed my perspective on life. The team is so transparent and genuinely cares.", author: "James T.", role: "Volunteer", image: "https://picsum.photos/seed/tm2/100/100" },
  { id: 'tm3', text: "I love knowing exactly where my donation goes. The transparency reports are unmatched.", author: "Elena R.", role: "Donor", image: "https://picsum.photos/seed/tm3/100/100" },
];

export const DONATION_OPTIONS: DonationOption[] = [
  { amount: 25, impact: 'Provides school supplies for 5 children' },
  { amount: 50, impact: 'Feeds a family of four for two weeks' },
  { amount: 100, impact: 'Funds a medical checkup camp for a village' },
  { amount: 500, impact: 'Sponsors a child’s entire year of education' },
];
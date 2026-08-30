import { Cpu, ShieldCheck, Shield, Scale, Users, Flag, Flame, CheckCircle2 } from 'lucide-react'

export const educationCards = [
  {
    Icon: Cpu,
    title: 'BSc (Hons) in Computer Engineering',
    subtitle: 'General Sir John Kotelawala Defence University',
    date: '2026 – Present',
    description:
      'Currently developing knowledge in programming, computer systems, digital electronics, embedded systems, engineering mathematics, problem solving, and technological innovation.',
    tags: [
      'Programming',
      'Computer Systems',
      'Digital Electronics',
      'Embedded Systems',
      'Engineering Mathematics',
      'Innovation',
    ],
  },
  {
    Icon: ShieldCheck,
    title: 'Officer Cadet – Intake 43',
    subtitle: 'General Sir John Kotelawala Defence University',
    date: null,
    description:
      'Undergoing professional military education and training designed to develop leadership, discipline, teamwork, physical endurance, responsibility, and decision-making capabilities.',
    tags: [
      'Leadership',
      'Drill & Parade',
      'Physical Training',
      'Team Activities',
      'Field Exercises',
      'Operational Awareness',
    ],
  },
]

export const coreValues = [
  { name: 'Discipline', Icon: Shield },
  { name: 'Integrity', Icon: Scale },
  { name: 'Leadership', Icon: Users },
  { name: 'Loyalty', Icon: Flag },
  { name: 'Courage', Icon: Flame },
  { name: 'Responsibility', Icon: CheckCircle2 },
]

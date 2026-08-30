import {
  Coffee,
  Boxes,
  Braces,
  FileCode2,
  Palette,
  Smartphone,
  HardDrive,
  CircuitBoard,
  Cpu,
  PenTool,
  Image,
  Workflow,
} from 'lucide-react'

// Percentages are stored in one place so they can be edited easily.
export const skillCategories = [
  {
    name: 'Programming',
    skills: [
      { name: 'Java', percent: 80, Icon: Coffee },
      { name: 'Object-Oriented Programming', percent: 80, Icon: Boxes },
      { name: 'JavaScript', percent: 70, Icon: Braces },
    ],
  },
  {
    name: 'Web Development',
    skills: [
      { name: 'HTML5', percent: 85, Icon: FileCode2 },
      { name: 'CSS3', percent: 80, Icon: Palette },
      { name: 'Responsive Web Design', percent: 75, Icon: Smartphone },
    ],
  },
  {
    name: 'Engineering & Creative Skills',
    skills: [
      { name: 'Computer Hardware', percent: 70, Icon: HardDrive },
      { name: 'Digital Systems', percent: 65, Icon: CircuitBoard },
      { name: 'Embedded Systems', percent: 60, Icon: Cpu },
      { name: 'UI/UX Design', percent: 70, Icon: PenTool },
      { name: 'Graphic Design', percent: 75, Icon: Image },
      { name: 'Algorithm Design', percent: 70, Icon: Workflow },
    ],
  },
]

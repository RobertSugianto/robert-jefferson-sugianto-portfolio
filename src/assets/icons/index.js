import {
  Box,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  FileCode2,
  FileText,
  Menu,
  Moon,
  Palette,
  Server,
  Sun,
  Users,
  X,
} from 'lucide-react';

export const iconMap = {
  sun: Sun,
  moon: Moon,
  menu: Menu,
  close: X,
  resume: FileText,
  code: Code2,
  briefcase: Briefcase,
  deployedCode: Box,
  codeBlocks: FileCode2,
  server: Server,
  database: Database,
  palette: Palette,
  groups: Users,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
};

export function getIcon(name) {
  return iconMap[name] || Box;
}

export default iconMap;

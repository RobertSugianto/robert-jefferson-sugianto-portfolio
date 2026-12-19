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

function Icon({ name, ...props }) {
  switch (name) {
    case 'sun':
      return <Sun {...props} />;
    case 'moon':
      return <Moon {...props} />;
    case 'menu':
      return <Menu {...props} />;
    case 'close':
      return <X {...props} />;
    case 'resume':
      return <FileText {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'codeBlocks':
      return <FileCode2 {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'groups':
      return <Users {...props} />;
    case 'chevronLeft':
      return <ChevronLeft {...props} />;
    case 'chevronRight':
      return <ChevronRight {...props} />;
    case 'deployedCode':
    default:
      return <Box {...props} />;
  }
}

export default Icon;

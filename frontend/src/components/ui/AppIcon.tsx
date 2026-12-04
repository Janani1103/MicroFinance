import React from "react";
import {
  Home,
  Users,
  CreditCard,
  Banknote,
  BarChart3,
  ClipboardList,
  Plus,
  FileText,
  Calendar,
  Wallet,
  AlertTriangle,
  UserCheck,
  Award,
  Calculator,
  Landmark,
  Settings,
  ShieldCheck,
  Bike,
  Handshake,
  Receipt,
  FilePenLine,
  CheckCircle2,
  Clock,
  Sliders,
  Percent,
  FolderKanban,
  TrendingUp,
  Briefcase,
  Building2,
  Lock,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  // Navigation & Core
  "🏠": Home,
  "👥": Users,
  "💳": CreditCard,
  "💵": Banknote,
  "📑": BarChart3,
  "📋": ClipboardList,
  "➕": Plus,
  "📄": FileText,
  "📅": Calendar,
  "💰": Wallet,
  "⚠️": AlertTriangle,
  "🧑‍💼": UserCheck,
  "🏅": Award,
  "🧮": Calculator,
  "🏦": Landmark,
  "⚙️": Settings,
  "🛡️": ShieldCheck,
  "🛵": Bike,
  "🤝": Handshake,
  "🧾": Receipt,
  "📝": FilePenLine,
  "✅": CheckCircle2,
  "🕒": Clock,
  "🎛️": Sliders,
  "📈": TrendingUp,
  "💼": Briefcase,
  "🏢": Building2,
  "🔒": Lock,
  "⚡": Sparkles,
  "%": Percent,
  // Named aliases
  home: Home,
  users: Users,
  loans: CreditCard,
  collections: Banknote,
  reports: BarChart3,
  list: ClipboardList,
  plus: Plus,
  file: FileText,
  calendar: Calendar,
  wallet: Wallet,
  alert: AlertTriangle,
  employee: UserCheck,
  award: Award,
  calculator: Calculator,
  bank: Landmark,
  settings: Settings,
  shield: ShieldCheck,
  bike: Bike,
  handshake: Handshake,
  receipt: Receipt,
  edit: FilePenLine,
  check: CheckCircle2,
  clock: Clock,
  sliders: Sliders,
  percent: Percent,
  modules: FolderKanban,
};

interface AppIconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function AppIcon({
  name,
  className = "w-4 h-4",
  strokeWidth = 1.85,
}: AppIconProps) {
  const IconComponent = ICON_MAP[name];
  if (IconComponent) {
    return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
  return <FolderKanban className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

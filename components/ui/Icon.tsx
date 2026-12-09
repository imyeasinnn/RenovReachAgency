import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Inbox,
  Layers,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageSquare,
  Menu,
  MonitorX,
  PenLine,
  Phone,
  PhoneMissed,
  Play,
  Quote,
  SearchX,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  check: Check,
  "chevron-down": ChevronDown,
  clock: Clock,
  "file-text": FileText,
  inbox: Inbox,
  layers: Layers,
  layout: LayoutTemplate,
  mail: Mail,
  "map-pin": MapPin,
  "message-square": MessageSquare,
  menu: Menu,
  "monitor-x": MonitorX,
  "pen-line": PenLine,
  phone: Phone,
  "phone-missed": PhoneMissed,
  play: Play,
  quote: Quote,
  "search-x": SearchX,
  send: Send,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  star: Star,
  "trending-up": TrendingUp,
  users: Users,
  wrench: Wrench,
  x: X,
  zap: Zap,
};

export function Icon({
  name,
  size = 20,
  className,
  strokeWidth = 1.7,
}: {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = icons[name] ?? Sparkles;
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} aria-hidden />;
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/logo-mark.svg"
        alt={compact ? "Renov Reach" : ""}
        width={744}
        height={1000}
        priority
        unoptimized
        className="h-9 w-auto shrink-0"
      />
      {!compact && (
        <span className="font-display text-[1.02rem] font-extrabold tracking-[-0.03em] text-ink">
          Renov<span className="text-sage"> Reach</span>
        </span>
      )}
    </span>
  );
}

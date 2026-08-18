import {
  Atom,
  Bell,
  Briefcase,
  CircleDollarSign,
  Coffee,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  Leaf,
  Music2,
  Music4,
  Newspaper,
  Radio,
  Smile,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Download,
  Globe,
  Inbox,
  Moon,
  PlaySquare,
  Shield,
  type LucideIcon,
} from "lucide-react";

const navIcons = {
  discover: PlaySquare,
  schedule: CalendarDays,
  library: Inbox,
  saved: Bookmark,
} as const;

export type NavIconName = keyof typeof navIcons;

export function NavIcon({
  name,
  active = false,
  className,
}: {
  name: NavIconName;
  active?: boolean;
  className?: string;
}) {
  const Component: LucideIcon =
    name === "saved" && active ? BookmarkCheck : navIcons[name];
  return (
    <Component
      className={className}
      strokeWidth={active ? 2.2 : 1.8}
      aria-hidden
    />
  );
}

const settingIcons = {
  bell: Bell,
  download: Download,
  shield: Shield,
  moon: Moon,
  globe: Globe,
} as const;

export function SettingIcon({
  name,
  className,
}: {
  name: keyof typeof settingIcons;
  className?: string;
}) {
  const Component = settingIcons[name];
  return <Component className={className} strokeWidth={1.9} aria-hidden />;
}

/* Topic icons for the onboarding chips. */
const topicIcons = {
  newspaper: Newspaper,
  graduation: GraduationCap,
  dumbbell: Dumbbell,
  music: Music2,
  coin: CircleDollarSign,
  smile: Smile,
  coffee: Coffee,
  radio: Radio,
  atom: Atom,
  compass: Compass,
  leaf: Leaf,
  waves: Music4,
  flame: Flame,
  briefcase: Briefcase,
} as const;

export function TopicIcon({
  name,
  className,
}: {
  name: keyof typeof topicIcons;
  className?: string;
}) {
  const Component = topicIcons[name];
  return <Component className={className} strokeWidth={1.9} aria-hidden />;
}

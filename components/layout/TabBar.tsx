"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/config/app";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { NavIcon } from "@/components/ui/Icon";

/** Phone navigation. Hidden from `lg` up, where the sidebar takes over. */
export function TabBar() {
  const pathname = usePathname();
  const { t } = useApp();

  return (
    <nav className="pointer-events-auto border-t border-line bg-card/95 px-2 pt-2 pb-3 backdrop-blur-xl">
      <div className="flex items-center">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-2xl py-1.5 text-[11px] font-semibold transition-colors duration-300",
                active ? "text-brand-600" : "text-ink-faint hover:text-ink-soft",
              )}
            >
              <NavIcon
                name={item.icon}
                active={active}
                className={cn(
                  "h-[22px] w-[22px] transition-transform duration-500 ease-spring",
                  active && "-translate-y-0.5 scale-110",
                )}
              />
              {t(item.labelKey)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { Sidebar } from "@/components/layout/Sidebar";
import { TabBar } from "@/components/layout/TabBar";
import { TopBar } from "@/components/layout/TopBar";
import { MiniPlayer } from "@/components/player/MiniPlayer";
import { PlayerBar } from "@/components/player/PlayerBar";
import { ToastHost } from "@/components/ui/Feedback";

/**
 * Responsive app chrome.
 *
 * - `lg` and up: fixed left sidebar, sticky top bar, full transport bar docked
 *   to the bottom of the content column.
 * - Below `lg`: the page fills the viewport with a floating mini player and
 *   tab bar, matching the handset design.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFullPlayer = pathname.startsWith("/play/");

  return (
    <div className="min-h-dvh w-full bg-surface">
      {!isFullPlayer && <Sidebar />}

      <div className={isFullPlayer ? "" : "lg:pl-66"}>
        {!isFullPlayer && <TopBar />}
        {/* Bottom padding clears the mobile dock / desktop player bar */}
        <main
          className={
            isFullPlayer
              ? "m-0 w-screen max-w-none p-0"
              : "pb-40 lg:pb-32"
          }
        >
          {children}
        </main>
      </div>

      {!isFullPlayer && <PlayerBar />}

      {/* Mobile dock */}
      {!isFullPlayer && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 lg:hidden">
          <MiniPlayer />
          <TabBar />
        </div>
      )}

      <ToastHost />
    </div>
  );
}

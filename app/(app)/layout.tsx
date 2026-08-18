import type { ReactNode } from "react";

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
  return (
    <div className="min-h-dvh bg-surface">
      <Sidebar />

      <div className="lg:pl-66">
        <TopBar />
        {/* Bottom padding clears the mobile dock / desktop player bar */}
        <main className="pb-40 lg:pb-32">{children}</main>
      </div>

      <PlayerBar />

      {/* Mobile dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <MiniPlayer />
        <TabBar />
      </div>

      <ToastHost />
    </div>
  );
}

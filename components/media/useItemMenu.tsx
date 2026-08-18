"use client";

import { useRouter } from "next/navigation";
import { AlarmClock, Bookmark, BookmarkX, Download, Share2, User } from "lucide-react";

import { useApp } from "@/components/providers/AppProvider";
import type { MenuItem } from "@/components/ui/Menu";
import type { Playable } from "@/types";

/**
 * The standard "⋮" menu shared by every content row and card, so the same
 * actions behave identically wherever they appear.
 */
export function useItemMenu(
  item: Playable,
  extra: MenuItem[] = [],
  onShare?: () => void,
): MenuItem[] {
  const router = useRouter();
  const { isSaved, toggleSaved, addDownload, isDownloaded, toggleReminder, hasReminder, showToast, t } =
    useApp();

  const saved = isSaved(item.id);
  const downloaded = isDownloaded(item.id);
  const reminded = hasReminder(item.id);

  const items: MenuItem[] = [
    {
      id: "save",
      label: saved ? t("removeFromSaved") : "Save",
      icon: saved ? <BookmarkX className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />,
      onSelect: () => {
        toggleSaved(item.id);
        showToast(saved ? "Removed from Saved" : "Saved");
      },
    },
    {
      id: "share",
      label: "Share",
      icon: <Share2 className="h-4 w-4" />,
      onSelect: onShare,
    },
  ];

  if (item.kind === "episode" || item.kind === "ambient" || item.kind === "song") {
    items.push({
      id: "download",
      label: downloaded ? "Downloaded" : t("download"),
      icon: <Download className="h-4 w-4" />,
      onSelect: () => {
        if (downloaded) return;
        addDownload(item.id);
        showToast("Download Started");
      },
    });
  }

  if (item.kind === "program" || item.kind === "episode") {
    items.push({
      id: "remind",
      label: reminded ? "Reminder off" : t("remindMe"),
      icon: <AlarmClock className="h-4 w-4" />,
      onSelect: () => {
        toggleReminder(item.id);
        if (!reminded) {
          showToast("Reminder Set", {
            label: "Undo",
            onAction: () => toggleReminder(item.id),
          });
        }
      },
    });
  }

  if (item.ownerHref) {
    items.push({
      id: "owner",
      label: t("goToArtist"),
      icon: <User className="h-4 w-4" />,
      onSelect: () => router.push(item.ownerHref as string),
    });
  }

  return [...items, ...extra];
}

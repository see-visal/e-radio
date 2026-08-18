"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlarmClock,
  ArrowUp,
  Check,
  Copy,
  Download,
  Heart,
  ListFilter,
  Share2,
  User,
  UserPlus,
} from "lucide-react";

import { comments as seedComments } from "@/data/notifications";
import { shareContacts, shareDestinations } from "@/data/sharing";
import { cn, formatCount } from "@/lib/utils";
import { playerHref } from "@/lib/media";
import { useApp } from "@/components/providers/AppProvider";
import { Artwork, Avatar } from "@/components/ui/Artwork";
import { Sheet, SheetAction } from "@/components/ui/Sheet";
import type { Comment, Playable } from "@/types";

/* ------------------------------------------------------------------ *
 * Program actions
 * ------------------------------------------------------------------ */

export function ProgramSheet({
  open,
  onClose,
  item,
  ownerName,
  listening,
  followers,
}: {
  open: boolean;
  onClose: () => void;
  item: Playable;
  ownerName: string;
  listening: number;
  followers: number;
}) {
  const router = useRouter();
  const {
    t,
    isFollowing,
    toggleFollow,
    addDownload,
    isDownloaded,
    toggleReminder,
    hasReminder,
    showToast,
  } = useApp();

  const following = isFollowing(item.id);
  const reminded = hasReminder(item.id);
  const downloaded = isDownloaded(item.id);
  const [shareOpen, setShareOpen] = useState(false);

  return (
    <>
      <Sheet open={open} onClose={onClose}>
      <div className="flex items-center gap-3 pb-4">
        <Artwork
          gradient={item.cover}
          pattern={item.pattern}
          seed={item.id}
          rounded="rounded-full"
          className="h-12 w-12"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-bold text-ink">{ownerName}</p>
          <p className="truncate text-[12px] text-ink-faint">
            {formatCount(listening)} Listening • {formatCount(followers)} Follower
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            toggleFollow(item.id);
            showToast(following ? "Unfollowed" : "Following");
          }}
          aria-pressed={following}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-400 ease-spring active:scale-95",
            following
              ? "bg-brand-50 text-brand-600 ring-1 ring-brand-200"
              : "bg-surface text-ink-soft ring-1 ring-line hover:text-ink",
          )}
        >
          {following ? (
            <Check className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <UserPlus className="h-3.5 w-3.5" aria-hidden />
          )}
          {following ? t("following") : t("follow")}
        </button>
      </div>

      <div className="border-t border-line/70">
        <SheetAction
          icon={<Download className="h-4.5 w-4.5" />}
          label={downloaded ? "Downloaded" : t("download")}
          onClick={() => {
            if (!downloaded) {
              addDownload(item.id);
              showToast("Download Started");
            }
            onClose();
          }}
        />
        <SheetAction
          icon={<AlarmClock className="h-4.5 w-4.5" />}
          label={reminded ? "Reminder off" : t("remindMe")}
          onClick={() => {
            toggleReminder(item.id);
            if (!reminded) {
              showToast("Reminder Set", {
                label: "Undo",
                onAction: () => toggleReminder(item.id),
              });
            }
            onClose();
          }}
        />
        <SheetAction
          icon={<User className="h-4.5 w-4.5" />}
          label={t("goToArtist")}
          onClick={() => {
            onClose();
            if (item.ownerHref) router.push(item.ownerHref);
          }}
        />
        <SheetAction
          icon={<Share2 className="h-4.5 w-4.5" />}
          label="Share"
          onClick={() => setShareOpen(true)}
        />
      </div>
      </Sheet>

      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        item={item}
      />
    </>
  );
}

/* ------------------------------------------------------------------ *
 * Share
 * ------------------------------------------------------------------ */

export function ShareSheet({
  open,
  onClose,
  item,
}: {
  open: boolean;
  onClose: () => void;
  item: Playable;
}) {
  const { t, showToast } = useApp();
  const sharePath = playerHref(item.id);
  const title = item.title;

  const copyLink = async () => {
    const url =
      typeof window === "undefined"
        ? sharePath
        : new URL(sharePath, window.location.origin).toString();

    try {
      await navigator.clipboard.writeText(url);
      showToast("Link Copied");
    } catch {
      // Keep the local mock useful when clipboard access is unavailable.
      showToast(`Copy this link: ${url}`);
    }
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose}>
      <p className="pb-4 text-[13px] text-ink-faint">Share “{title}”</p>

      <p className="pb-2 text-[13px] font-semibold text-ink">Send to</p>
      <div className="no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-5">
        {shareContacts.map((contact, index) => (
          <button
            key={contact.id}
            type="button"
            onClick={() => {
              onClose();
              showToast(`Shared with ${contact.name}`);
            }}
            style={{ animationDelay: `${index * 45}ms` }}
            className="flex w-16 shrink-0 animate-pop-in flex-col items-center gap-1.5"
          >
            <Avatar
              gradient={contact.avatar}
              label={contact.initials}
              seed={contact.id}
              className="h-14 w-14 text-[15px] shadow-card transition-transform duration-300 hover:-translate-y-1"
            />
            <span className="truncate text-[11px] text-ink-faint">{contact.name}</span>
          </button>
        ))}
      </div>

      <p className="border-t border-line/70 pt-4 pb-2 text-[13px] font-semibold text-ink">
        Share to app
      </p>

      <div className="no-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-5">
        {shareDestinations.map((target, index) => (
          <button
            key={target.id}
            type="button"
            onClick={() => {
              onClose();
              showToast(`Shared to ${target.label}`);
            }}
            style={{ animationDelay: `${index * 45}ms` }}
            className="flex w-16 shrink-0 animate-pop-in flex-col items-center gap-1.5"
          >
            <span
              className="grid h-14 w-14 place-items-center rounded-full text-[18px] font-bold text-white shadow-card transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: target.tint }}
            >
              {target.initial}
            </span>
            <span className="truncate text-[11px] text-ink-faint">
              {target.label}
            </span>
          </button>
        ))}
      </div>

      <div className="border-t border-line/70">
        <SheetAction
          icon={<Copy className="h-4.5 w-4.5" />}
          label={t("copyLink")}
          onClick={copyLink}
        />
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------ *
 * Comments
 * ------------------------------------------------------------------ */

export function CommentsSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, user } = useApp();
  const [thread, setThread] = useState<Comment[]>(seedComments);
  const [draft, setDraft] = useState("");
  const [liked, setLiked] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [newest, setNewest] = useState(true);

  const ordered = useMemo(
    () => (newest ? thread : [...thread].reverse()),
    [thread, newest],
  );

  const total = thread.reduce(
    (sum, comment) => sum + 1 + (comment.replies?.length ?? 0),
    0,
  );

  const submit = () => {
    const body = draft.trim();
    if (!body) return;
    setThread((prev) => [
      {
        id: `c-${Date.now()}`,
        author: user.handle,
        body,
        timeAgo: "now",
        likes: 0,
        avatar: ["#8b5cf6", "#4f7cf7"],
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      showClose
      title={`${total} ${t("comments")}`}
      titleAdornment={
        <button
          type="button"
          onClick={() => setNewest((v) => !v)}
          aria-label="Sort comments"
          className="grid h-7 w-7 place-items-center rounded-full text-ink-faint transition-colors hover:bg-surface hover:text-ink"
        >
          <ListFilter className="h-4 w-4" aria-hidden />
        </button>
      }
      className="sm:max-w-xl"
    >
      <div className="no-scrollbar max-h-[52vh] space-y-5 overflow-y-auto pb-4">
        {ordered.map((comment, index) => (
          <CommentBlock
            key={comment.id}
            comment={comment}
            index={index}
            liked={liked}
            onLike={(id) =>
              setLiked((prev) =>
                prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
              )
            }
            expanded={expanded.includes(comment.id)}
            onToggleReplies={() =>
              setExpanded((prev) =>
                prev.includes(comment.id)
                  ? prev.filter((x) => x !== comment.id)
                  : [...prev, comment.id],
              )
            }
          />
        ))}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="flex items-center gap-2.5 border-t border-line/70 pt-4"
      >
        <Avatar
          gradient={["#8b5cf6", "#4f7cf7"]}
          label={user.initials}
          className="h-9 w-9 text-[11px]"
        />
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t("addComment")}
          aria-label={t("addComment")}
          className="min-w-0 flex-1 rounded-full bg-surface px-4 py-2.5 text-[14px] text-ink outline-none ring-1 ring-line placeholder:text-ink-faint focus:ring-brand-400"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Post comment"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-gradient-r text-white transition-transform duration-300 active:scale-90 disabled:opacity-40"
        >
          <ArrowUp className="h-4 w-4" aria-hidden />
        </button>
      </form>
    </Sheet>
  );
}

function CommentBlock({
  comment,
  index,
  liked,
  onLike,
  expanded,
  onToggleReplies,
  nested = false,
}: {
  comment: Comment;
  index: number;
  liked: string[];
  onLike: (id: string) => void;
  expanded?: boolean;
  onToggleReplies?: () => void;
  nested?: boolean;
}) {
  const isLiked = liked.includes(comment.id);
  const likes = comment.likes + (isLiked ? 1 : 0);

  return (
    <div
      className={cn("flex animate-fade-up gap-2.5", nested && "ml-9")}
      style={{ animationDelay: `${index * 55}ms` }}
    >
      <Avatar
        gradient={comment.avatar}
        seed={comment.id}
        className={cn(nested ? "h-7 w-7" : "h-9 w-9")}
      />

      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold text-ink">{comment.author}</p>
        <p className="mt-0.5 text-[13.5px] leading-5 text-ink-soft">
          {comment.body}
        </p>

        <div className="mt-1 flex items-center gap-4 text-[12px] text-ink-faint">
          <span>{comment.timeAgo}</span>
          <button type="button" className="font-medium hover:text-ink-soft">
            Reply
          </button>

          <button
            type="button"
            onClick={() => onLike(comment.id)}
            aria-pressed={isLiked}
            className="ml-auto flex items-center gap-1 transition-colors hover:text-ink-soft"
          >
            <Heart
              className={cn(
                "h-3.5 w-3.5 transition-all duration-400 ease-spring",
                isLiked && "scale-110 fill-red-500 text-red-500",
              )}
              aria-hidden
            />
            {likes > 0 && likes}
          </button>
        </div>

        {comment.replies && comment.replies.length > 0 && (
          <>
            <button
              type="button"
              onClick={onToggleReplies}
              className="mt-2 flex items-center gap-2 text-[12px] text-ink-faint hover:text-ink-soft"
            >
              <span className="h-px w-5 bg-line" aria-hidden />
              {expanded ? "Hide replies" : `View ${comment.replies.length} replies`}
            </button>

            {expanded && (
              <div className="mt-3 space-y-4">
                {comment.replies.map((reply, replyIndex) => (
                  <CommentBlock
                    key={reply.id}
                    comment={reply}
                    index={replyIndex}
                    liked={liked}
                    onLike={onLike}
                    nested
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

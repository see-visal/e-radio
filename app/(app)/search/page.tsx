"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpLeft, Clock, Search, X } from "lucide-react";

import { searchSuggestions } from "@/data/collections";
import { searchAll, suggestionsFor } from "@/lib/search";
import { stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { ArtistRow } from "@/components/library/Tiles";
import { MediaRow } from "@/components/media/MediaRow";

export default function SearchPage() {
  const router = useRouter();
  const { t, searchHistory, addSearch, removeSearch } = useApp();
  const [query, setQuery] = useState("");

  const results = useMemo(() => searchAll(query), [query]);
  const suggestions = useMemo(
    () => suggestionsFor(query, searchSuggestions),
    [query],
  );

  const typing = query.trim().length > 0;
  const empty = typing && results.total === 0;

  return (
    <div>
      {/* ---- Search bar ---- */}
      <div className="sticky top-0 z-20 border-b border-line bg-surface/90 py-3 backdrop-blur-xl lg:top-20">
        <Container className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="-ml-2 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-card"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full bg-card px-4 py-2.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-brand-400 lg:max-w-2xl">
            <Search className="h-4.5 w-4.5 shrink-0 text-ink-faint" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addSearch(query);
              }}
              placeholder={t("searchPlaceholder")}
              aria-label={t("search")}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-faint"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="grid h-6 w-6 shrink-0 animate-pop-in place-items-center rounded-full text-ink-faint hover:bg-surface"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        </Container>
      </div>

      <Container className="pt-4">
        {/* ---- No results ---- */}
        {empty && (
          <p className="animate-fade-up py-6 text-center text-[14px] text-ink-faint">
            No results found for “{query}”
          </p>
        )}

        {/* ---- Suggestions ---- */}
        {typing && suggestions.length > 0 && (
          <ul className="mb-2">
            {suggestions.map((suggestion, index) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    addSearch(suggestion);
                  }}
                  style={{ animationDelay: stagger(index, 40) }}
                  className="flex w-full animate-fade-up items-center gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-card"
                >
                  <Search className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
                  <span className="min-w-0 flex-1 truncate text-[14.5px] text-ink">
                    {suggestion}
                  </span>
                  <ArrowUpLeft className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* ---- Results ---- */}
        {typing && results.artists.length > 0 && (
          <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
            {results.artists.map((artist, index) => (
              <ArtistRow key={artist.id} artist={artist} index={index} />
            ))}
          </div>
        )}

        {typing && results.items.length > 0 && (
          <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
            {results.items.map((item, index) => (
              <MediaRow
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                queue={results.items.map((i) => i.id)}
              />
            ))}
          </div>
        )}

        {/* ---- Recent searches ---- */}
        {(!typing || empty) && searchHistory.length > 0 && (
          <ul className={empty ? "mt-2" : undefined}>
            {searchHistory.map((term, index) => (
              <li
                key={term}
                style={{ animationDelay: stagger(index, 40) }}
                className="flex animate-fade-up items-center gap-3 rounded-xl px-2 py-2.5"
              >
                <Clock className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
                <button
                  type="button"
                  onClick={() => setQuery(term)}
                  className="min-w-0 flex-1 truncate text-left text-[14.5px] text-ink"
                >
                  {term}
                </button>
                <button
                  type="button"
                  onClick={() => removeSearch(term)}
                  aria-label={`Remove ${term}`}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink-faint hover:bg-card"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </div>
  );
}

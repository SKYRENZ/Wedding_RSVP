"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { GuestInfo, getGuestTableLabel, searchGuests } from "@/data/seatingData";

interface ViewportState {
  isKeyboardOpen: boolean;
  visibleHeight: number | null;
  offsetTop: number;
  dropdownMaxHeight: number;
}

export default function SeatingFinder() {
  const [query, setQuery] = useState("");
  const [selectedGuest, setSelectedGuest] = useState<GuestInfo | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [viewport, setViewport] = useState<ViewportState>({
    isKeyboardOpen: false,
    visibleHeight: null,
    offsetTop: 0,
    dropdownMaxHeight: 260,
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const baseHeightRef = useRef<number>(0);

  // Track mobile virtual keyboard via Visual Viewport API (Android Chrome & iOS Safari)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    baseHeightRef.current = Math.max(window.innerHeight, vv.height);

    const updateViewport = () => {
      const currentBase = Math.max(baseHeightRef.current, window.innerHeight);
      const heightDiff = currentBase - vv.height;
      const isKeyboardOpen = heightDiff > 120;

      // Estimate available space below the search input (~200px from top when keyboard is open)
      // keeping 20px clearance above the keyboard.
      const availableBelow = vv.height - 205 - 20;
      const dropdownMaxHeight = isKeyboardOpen
        ? Math.min(260, Math.max(120, availableBelow))
        : 260;

      setViewport({
        isKeyboardOpen,
        visibleHeight: isKeyboardOpen ? vv.height : null,
        offsetTop: isKeyboardOpen ? vv.offsetTop : 0,
        dropdownMaxHeight,
      });
    };

    const handleOrientationOrWindowResize = () => {
      if (!window.visualViewport) return;
      if (window.visualViewport.height >= window.innerHeight - 40) {
        baseHeightRef.current = window.innerHeight;
      }
      updateViewport();
    };

    vv.addEventListener("resize", updateViewport);
    vv.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", handleOrientationOrWindowResize);

    return () => {
      vv.removeEventListener("resize", updateViewport);
      vv.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", handleOrientationOrWindowResize);
    };
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchGuests(query, 8);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectGuest = (guest: GuestInfo) => {
    setSelectedGuest(guest);
    setQuery(guest.name);
    setIsDropdownOpen(false);
    setHighlightedIndex(-1);
    searchInputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery("");
    setSelectedGuest(null);
    setIsDropdownOpen(false);
    setHighlightedIndex(-1);
    searchInputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isDropdownOpen || suggestions.length === 0) {
      if (e.key === "Enter" && query.trim()) {
        e.preventDefault();
        const top = searchGuests(query, 1);
        if (top.length > 0) {
          handleSelectGuest(top[0]);
        }
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
        handleSelectGuest(suggestions[highlightedIndex]);
      } else if (suggestions.length > 0) {
        handleSelectGuest(suggestions[0]);
      }
    } else if (e.key === "Escape") {
      setIsDropdownOpen(false);
    }
  };

  return (
    <div className="h-[100dvh] max-h-[100dvh] w-full bg-[#1c110b] flex items-center justify-center overflow-hidden overscroll-none sm:p-6">
      {/* Editorial portrait canvas: full-bleed on mobile, poised frame on desktop */}
      <div
        className={`relative w-full sm:max-w-[430px] flex flex-col overflow-hidden overscroll-none sm:rounded-sm sm:border sm:border-[#c4a882]/25 sm:shadow-2xl transition-[height] duration-200 ease-out ${
          viewport.isKeyboardOpen
            ? ""
            : "h-[100dvh] sm:h-[min(840px,calc(100dvh-3rem))]"
        }`}
        style={{
          height:
            viewport.isKeyboardOpen && viewport.visibleHeight
              ? `${viewport.visibleHeight}px`
              : undefined,
          transform:
            viewport.isKeyboardOpen && viewport.offsetTop
              ? `translateY(${viewport.offsetTop}px)`
              : undefined,
        }}
      >
        {/* Primary Wedding Photograph */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/image/Seating BG.JPG"
            alt="Anjo and Pam"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 430px"
            className="object-cover object-top"
          />
        </div>

        {/* Soft uniform warm ivory overlay across the entire background */}
        <div
          className="absolute inset-0 pointer-events-none bg-[#faf6ef]/30"
          aria-hidden="true"
        />

        {/* Subtle top scrim for monogram & subtitle legibility */}
        <div
          className="absolute inset-x-0 top-0 h-56 pointer-events-none bg-gradient-to-b from-[#faf6ef]/70 via-[#faf6ef]/25 to-transparent"
          aria-hidden="true"
        />

        {/* Top Branding Element: positioned above the couple's heads */}
        <header
          className={`relative z-10 px-6 flex flex-col items-center text-center shrink-0 transition-[padding] duration-200 ease-out ${
            viewport.isKeyboardOpen ? "pt-3" : "pt-14 sm:pt-16"
          }`}
        >
          <div className="w-32 sm:w-36">
            <Image
              src="/logo/Wordlogo ate transparent.png"
              alt="Anjo & Pam"
              width={1568}
              height={1088}
              priority
              className="w-full h-auto object-contain"
            />
          </div>
        </header>

        {/* Centered Interactive Seat Finder Container */}
        <main
          className={`relative z-10 flex-1 flex justify-center px-6 w-full transition-[padding] duration-200 ease-out ${
            viewport.isKeyboardOpen
              ? "items-start pt-4 pb-5"
              : "items-center pb-16 sm:pb-20"
          }`}
          aria-label="Seat lookup"
        >
          <div className="w-full max-w-[330px] mx-auto">
            {!selectedGuest ? (
              <div className="relative w-full">
                <div className="mb-3 flex justify-center">
                  <p
                    className="inline-block bg-[#faf6ef]/90 border border-[#c4a882]/50 rounded-sm px-4 py-1.5 text-center text-xs sm:text-[13px] uppercase tracking-[0.22em] text-[#6d1a36] font-semibold shadow-sm"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Your Seat Awaits You
                  </p>
                </div>
                <div className="relative w-full">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setIsDropdownOpen(true);
                      setHighlightedIndex(-1);
                    }}
                    onFocus={() => {
                      if (query.trim() && suggestions.length > 0) {
                        setIsDropdownOpen(true);
                      }
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Search your name"
                    style={{
                      minHeight: "50px",
                      padding: "12px 44px 12px 16px",
                      boxSizing: "border-box",
                    }}
                    className="w-full bg-[#faf6ef]/95 border border-[#6d1a36]/45 rounded-md text-base leading-[22px] font-serif text-[#24140a] shadow-sm placeholder:text-[#6b4c3b]/65 focus:outline-none focus:border-[#6d1a36] focus:ring-1 focus:ring-[#6d1a36]/40 transition-colors duration-150"
                    autoComplete="off"
                    role="combobox"
                    aria-label="Search your name"
                    aria-autocomplete="list"
                    aria-controls="seating-suggestions"
                    aria-expanded={isDropdownOpen && suggestions.length > 0}
                  />

                  {query && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-sm text-[#6b4c3b]/75 hover:text-[#6d1a36] hover:bg-[#eddcd2]/50 flex items-center justify-center text-xs transition-colors duration-150 cursor-pointer"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Overlay Suggestions Dropdown (does not shift the search input) */}
                {isDropdownOpen && suggestions.length > 0 && (
                  <div
                    id="seating-suggestions"
                    ref={dropdownRef}
                    role="listbox"
                    style={{ maxHeight: `${viewport.dropdownMaxHeight}px` }}
                    className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#faf6ef]/[0.98] border border-[#c4a882]/80 rounded-md shadow-lg overflow-y-auto overscroll-contain divide-y divide-[#c4a882]/30"
                  >
                    {suggestions.map((guest, idx) => {
                      const isHighlighted = idx === highlightedIndex;
                      return (
                        <button
                          key={guest.id}
                          type="button"
                          role="option"
                          aria-selected={isHighlighted}
                          onClick={() => handleSelectGuest(guest)}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          className={`w-full min-h-[46px] flex items-center text-left px-3.5 py-2.5 text-base font-serif leading-snug transition-colors duration-100 cursor-pointer ${
                            isHighlighted
                              ? "bg-[#eddcd2]/65 text-[#6d1a36]"
                              : "text-[#24140a] hover:bg-[#eddcd2]/45"
                          }`}
                        >
                          <span className="block truncate">{guest.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Subtle no-match guidance */}
                {query.trim().length >= 2 && suggestions.length === 0 && (
                  <p className="absolute left-0 right-0 top-full mt-2 text-center text-xs font-serif text-[#faf6ef] bg-[#24140a]/65 rounded px-3 py-1.5">
                    No match found. Try your first or last name.
                  </p>
                )}
              </div>
            ) : (
              /* Personalized Wedding Place Card in the exact same centered position */
              <div className="w-full bg-[#faf6ef]/[0.97] border border-[#c4a882]/80 rounded-md p-6 sm:p-7 text-center shadow-md animate-fadeIn">
                <p className="text-[19px] sm:text-xl font-serif font-medium text-[#24140a] tracking-wide leading-snug">
                  {selectedGuest.name}
                </p>

                <div
                  className="w-12 h-px bg-[#c4a882]/75 mx-auto my-5"
                  aria-hidden="true"
                />

                <h2
                  className="text-[30px] sm:text-[32px] font-bold text-[#6d1a36] tracking-wide leading-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {getGuestTableLabel(selectedGuest)}
                </h2>

                <button
                  type="button"
                  onClick={handleClear}
                  className="mt-6 inline-block text-[13px] font-serif font-medium uppercase tracking-[0.2em] text-[#6d1a36] hover:text-[#4e1226] border-b border-[#6d1a36]/45 hover:border-[#6d1a36] pb-0.5 transition-colors duration-150 cursor-pointer"
                >
                  Search Again
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

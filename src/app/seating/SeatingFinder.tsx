"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { GuestInfo, getGuestTableLabel, searchGuests } from "@/data/seatingData";
import SeatingMapModal from "./SeatingMapModal";

interface CompositionKeyboardState {
  shiftY: number;
  dropdownMaxHeight: number;
}

export default function SeatingFinder() {
  const [query, setQuery] = useState("");
  const [selectedGuest, setSelectedGuest] = useState<GuestInfo | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [kbState, setKbState] = useState<CompositionKeyboardState>({
    shiftY: 0,
    dropdownMaxHeight: 260,
  });

  const compositionRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentShiftRef = useRef(0);

  // Single coordinated Visual Viewport listener:
  // Manual page scrolling is disabled; when the mobile keyboard opens,
  // the ONE shared composition container shifts upward smoothly as a unit.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    let rafId: number | null = null;

    const updateComposition = () => {
      rafId = null;
      const comp = compositionRef.current;
      if (!comp) return;

      const compRect = comp.getBoundingClientRect();
      const naturalCompHeight = compRect.height;
      const visibleTop = vv.offsetTop;
      const visibleBottom = vv.offsetTop + vv.height;
      const isKeyboardOpen = naturalCompHeight - vv.height > 120;

      if (!isKeyboardOpen) {
        if (currentShiftRef.current !== 0) {
          currentShiftRef.current = 0;
          setKbState({ shiftY: 0, dropdownMaxHeight: 260 });
        }
        return;
      }

      const input = searchInputRef.current;
      if (!input) return;

      const inputRect = input.getBoundingClientRect();
      const naturalInputBottom = inputRect.bottom - currentShiftRef.current;
      const naturalInputTop = inputRect.top - currentShiftRef.current;

      // Reserve ~140px below the input so both the input and suggestions sit above the keyboard
      const desiredMaxBottom = visibleBottom - 140;
      const neededShift = Math.min(0, desiredMaxBottom - naturalInputBottom);
      // Never push the input itself above the top of the visible viewport
      const maxSafeUpwardShift = Math.min(0, visibleTop + 16 - naturalInputTop);
      const shiftY = Math.round(Math.max(neededShift, maxSafeUpwardShift));

      const finalInputBottom = naturalInputBottom + shiftY;
      const availableBelow = visibleBottom - finalInputBottom - 16;
      const dropdownMaxHeight = Math.min(
        260,
        Math.max(110, Math.floor(availableBelow))
      );

      currentShiftRef.current = shiftY;
      setKbState({ shiftY, dropdownMaxHeight });
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateComposition);
    };

    vv.addEventListener("resize", scheduleUpdate);
    vv.addEventListener("scroll", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      vv.removeEventListener("resize", scheduleUpdate);
      vv.removeEventListener("scroll", scheduleUpdate);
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
    setIsMapOpen(false);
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
    <div className="fixed inset-0 w-full bg-[#1c110b] flex items-center justify-center overflow-hidden overscroll-none touch-none sm:p-6">
      {/* ONE shared composition container: photo, branding, and seat finder move together */}
      <div
        ref={compositionRef}
        style={{
          transform: kbState.shiftY
            ? `translateY(${kbState.shiftY}px)`
            : undefined,
        }}
        className="relative w-full h-full sm:h-[min(840px,calc(100%-3rem))] sm:max-w-[430px] flex flex-col overflow-hidden overscroll-none sm:rounded-sm sm:border sm:border-[#c4a882]/25 sm:shadow-2xl transition-transform duration-200 ease-out"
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

        {/* Subtle top scrim for monogram legibility */}
        <div
          className="absolute inset-x-0 top-0 h-56 pointer-events-none bg-gradient-to-b from-[#faf6ef]/70 via-[#faf6ef]/25 to-transparent"
          aria-hidden="true"
        />

        {/* Subtle bottom scrim for hashtag legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-[#faf6ef]/85 via-[#faf6ef]/40 to-transparent"
          aria-hidden="true"
        />

        {/* Top Branding Element: positioned above the couple's heads */}
        <header className="relative z-10 pt-14 sm:pt-16 px-6 flex flex-col items-center text-center shrink-0">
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
          <p
            className="mt-2 text-xs sm:text-[13px] tracking-[0.28em] text-[#6d1a36] font-medium"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            12.21.26
          </p>
        </header>

        {/* Centered Seat Finder Content */}
        <main
          className="relative z-10 flex-1 flex items-center justify-center px-6 pb-6 sm:pb-8 w-full"
          aria-label="Seat lookup"
        >
          <div className="w-full max-w-[330px] mx-auto touch-auto">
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

                {/* Overlay Suggestions Dropdown (independently scrollable) */}
                {isDropdownOpen && suggestions.length > 0 && (
                  <div
                    id="seating-suggestions"
                    ref={dropdownRef}
                    role="listbox"
                    style={{ maxHeight: `${kbState.dropdownMaxHeight}px` }}
                    className="absolute left-0 right-0 top-full mt-2 z-30 bg-[#faf6ef]/[0.98] border border-[#c4a882]/80 rounded-md shadow-lg overflow-y-auto overscroll-contain touch-pan-y divide-y divide-[#c4a882]/30"
                  >
                    {suggestions.map((guest, idx) => {
                      const isHighlighted = idx === highlightedIndex;
                      return (
                        <button
                          key={guest.id}
                          type="button"
                          role="option"
                          aria-selected={isHighlighted}
                          onMouseDown={(e) => e.preventDefault()}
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
                  <p className="absolute left-0 right-0 top-full mt-2 text-center text-xs font-serif text-[#faf6ef] bg-[#24140a]/75 rounded px-3 py-2">
                    No Match Found, Please Approach Mrs. Vicky Derla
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

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setIsMapOpen(true)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#6d1a36] hover:bg-[#57132a] text-[#faf6ef] border border-[#c4a882]/70 text-[13px] font-serif font-medium uppercase tracking-[0.16em] shadow-sm transition-colors duration-150 cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 shrink-0 text-[#d4bc9a]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>View Seating Map</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClear}
                  className="mt-5 inline-block text-[13px] font-serif font-medium uppercase tracking-[0.2em] text-[#6d1a36] hover:text-[#4e1226] border-b border-[#6d1a36]/45 hover:border-[#6d1a36] pb-0.5 transition-colors duration-150 cursor-pointer"
                >
                  Search Again
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Wedding Hashtags Footer */}
        <footer className="relative z-10 pb-6 sm:pb-7 px-6 text-center shrink-0 pointer-events-none">
          <p className="font-serif italic text-xs sm:text-[13px] leading-relaxed text-[#24140a] tracking-wide">
            #ANJOurneytoforeverwithPAM
            <br />
            #ANJOfoundhisPAMhabambuhay
          </p>
        </footer>
      </div>

      {selectedGuest && (
        <SeatingMapModal
          guest={selectedGuest}
          isOpen={isMapOpen}
          onClose={() => setIsMapOpen(false)}
        />
      )}
    </div>
  );
}

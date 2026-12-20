"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { GuestInfo, getGuestTableLabel, searchGuests } from "@/data/seatingData";

interface KeyboardLayout {
  isOpen: boolean;
  shiftY: number;
  dropdownMaxHeight: number;
}

export default function SeatingFinder() {
  const [query, setQuery] = useState("");
  const [selectedGuest, setSelectedGuest] = useState<GuestInfo | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [keyboardLayout, setKeyboardLayout] = useState<KeyboardLayout>({
    isOpen: false,
    shiftY: 0,
    dropdownMaxHeight: 260,
  });

  const frameRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Single coordinated Visual Viewport listener (Android Chrome, Brave, iOS Safari)
  // Repositions ONLY the search interface; photograph and branding stay fixed.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    let rafId: number | null = null;

    const computeLayout = () => {
      rafId = null;
      const frame = frameRef.current;
      if (!frame) return;

      const frameRect = frame.getBoundingClientRect();
      const visibleTop = Math.max(frameRect.top, vv.offsetTop);
      const visibleBottom = Math.min(frameRect.bottom, vv.offsetTop + vv.height);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);

      // Keyboard is considered open when visible region inside frame shrinks significantly
      const occludedBottom = frameRect.bottom - visibleBottom;
      const isOpen = occludedBottom > 120;

      if (!isOpen) {
        setKeyboardLayout((prev) =>
          prev.isOpen || prev.shiftY !== 0 || prev.dropdownMaxHeight !== 260
            ? { isOpen: false, shiftY: 0, dropdownMaxHeight: 260 }
            : prev
        );
        return;
      }

      const frameCenterY = frameRect.top + frameRect.height / 2;
      // Place search wrapper in the upper-middle of the visible region so input + dropdown
      // fit comfortably above the keyboard with >= 16px bottom clearance.
      const desiredCenterY =
        visibleTop + Math.min(visibleHeight * 0.34, Math.max(96, visibleHeight - 190));
      const shiftY = Math.round(Math.min(0, desiredCenterY - frameCenterY));

      // Search wrapper is ~94px tall (label + input), so bottom of input is ~47px below center
      const inputBottomY = frameCenterY + shiftY + 47;
      const availableBelow = visibleBottom - inputBottomY - 16;
      const dropdownMaxHeight = Math.min(260, Math.max(110, Math.floor(availableBelow)));

      setKeyboardLayout({
        isOpen: true,
        shiftY,
        dropdownMaxHeight,
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeLayout);
    };

    vv.addEventListener("resize", scheduleUpdate);
    vv.addEventListener("scroll", scheduleUpdate);
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      vv.removeEventListener("resize", scheduleUpdate);
      vv.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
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
    <div className="fixed inset-0 w-full bg-[#1c110b] flex items-center justify-center overflow-hidden overscroll-none sm:p-6">
      {/* Static editorial portrait canvas: never shifts or resizes when keyboard opens */}
      <div
        ref={frameRef}
        className="relative w-full h-full sm:h-[min(840px,calc(100%-3rem))] sm:max-w-[430px] overflow-hidden overscroll-none sm:rounded-sm sm:border sm:border-[#c4a882]/25 sm:shadow-2xl"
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

        {/* Static Top Branding Element: positioned above the couple's heads */}
        <header className="relative z-10 pt-14 sm:pt-16 px-6 flex flex-col items-center text-center pointer-events-none">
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

        {/* Independent Centered Seat Finder Layer */}
        <main
          className="absolute inset-0 z-20 flex items-center justify-center px-6 pointer-events-none"
          aria-label="Seat lookup"
        >
          <div
            className="w-full max-w-[330px] mx-auto pointer-events-auto transition-transform duration-200 ease-out"
            style={{
              transform: keyboardLayout.shiftY
                ? `translateY(${keyboardLayout.shiftY}px)`
                : undefined,
            }}
          >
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

                {/* Overlay Suggestions Dropdown */}
                {isDropdownOpen && suggestions.length > 0 && (
                  <div
                    id="seating-suggestions"
                    ref={dropdownRef}
                    role="listbox"
                    style={{ maxHeight: `${keyboardLayout.dropdownMaxHeight}px` }}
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

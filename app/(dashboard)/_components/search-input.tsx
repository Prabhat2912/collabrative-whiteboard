"use client";

import { Input } from "@/components/ui/input";
import qs from "query-string";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDebounce } from "use-debounce";
import { useEffect, useRef, useState, useSyncExternalStore, ChangeEvent } from "react";

export const SearchInput = () => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [debouncedValue] = useDebounce(value, 500);
  // Render ⌘K on Apple keyboards, Ctrl+K elsewhere. Read via
  // useSyncExternalStore so server and client render identically.
  const modLabel = useSyncExternalStore(
    () => () => {},
    () => {
      const platform =
        (navigator as Navigator & { userAgentData?: { platform?: string } })
          .userAgentData?.platform ??
        navigator.platform ??
        "";
      return /mac|iphone|ipad|darwin/i.test(platform) ? "⌘K" : "Ctrl K";
    },
    () => "⌘K"
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: "/",
        query: {
          search: debouncedValue,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );
    router.push(url);
  }, [debouncedValue, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className='w-full relative max-w-[520px]'>
      <Search className='absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground h-4 w-4 pointer-events-none' />
      <Input
        ref={inputRef}
        className='w-full pl-9 pr-16 h-10 rounded-xl bg-card'
        placeholder='Search boards…'
        aria-label='Search boards'
        aria-keyshortcuts='Control+K Meta+K'
        onChange={handleChange}
        value={value}
      />
      <kbd className='pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border border-border bg-background px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap text-muted-foreground sm:block'>
        {modLabel}
      </kbd>
    </div>
  );
};

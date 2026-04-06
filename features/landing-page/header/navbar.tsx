"use client";

import { useEffect, useState } from "react";
import { Magnetic } from "@/components/personal-ui/common/magnetic";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const NAVITEMS = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Works", link: "/works" },
];

const PRIMARY_STORAGE_KEY = "design-1-primary";

/** Swatch + matching `--primary-text` for nav copy (dark mix per hue). */
const COLORS = [
  { name: "Primary", hex: "#c53c00", text: "#3d2610" },
  { name: "Purple", hex: "#9D00FF", text: "#3b0066" },
  { name: "Blue", hex: "#4682B4", text: "#1a3347" },
  { name: "Strawberry", hex: "#FA5053", text: "#5c181a" },
  { name: "Green", hex: "#2E6F40", text: "#14532d" },
] as const;

function applyPrimaryCss(hex: string, primaryText: string) {
  const root = document.documentElement;
  root.style.setProperty("--primary", hex);
  root.style.setProperty("--primary-text", primaryText);
}

export function Navbar() {
  const [selectedName, setSelectedName] = useState<string>(COLORS[0].name);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PRIMARY_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        hex?: string;
        text?: string;
        name?: string;
      };
      if (parsed.hex && parsed.text) {
        applyPrimaryCss(parsed.hex, parsed.text);
        if (parsed.name) setSelectedName(parsed.name);
      }
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className="pt-6 fixed w-full z-50">
      <div className="max-w-[1540px] w-full mx-auto relative flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-heading hover:text-primary transition-all duration-300 cursor-pointer text-primary-text mix-blend-difference px-3 py-2 rounded-full bg-white/50 backdrop-blur-sm">
            ginger . rocks
          </h1>
        </div>
        <div
          className="flex items-center justify-center gap-2 backdrop-blur-sm px-3 py-4 bg-white/50 rounded-full"
          role="group"
          aria-label="Theme color"
        >
          {COLORS.map((color) => {
            const isSelected = selectedName === color.name;
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Use ${color.name} as primary color`}
                aria-pressed={isSelected}
                className={cn(
                  "size-3 rounded-full transition-transform cursor-pointer outline-none",
                  "hover:scale-150 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/40",
                  isSelected && " scale-125"
                )}
                style={{ backgroundColor: color.hex }}
                onClick={() => {
                  applyPrimaryCss(color.hex, color.text);
                  setSelectedName(color.name);
                  localStorage.setItem(
                    PRIMARY_STORAGE_KEY,
                    JSON.stringify({
                      hex: color.hex,
                      text: color.text,
                      name: color.name,
                    })
                  );
                }}
              />
            );
          })}
        </div>
        <div className="flex items-center gap-5 bg-white/50 backdrop-blur-sm px-5 py-4 rounded-full">
          <ul className="flex items-center gap-4 text-lg">
            {NAVITEMS.map((items) => (
              <li
                key={items.link}
                className="group flex items-center gap-2 text-sm text-primary-text font-bold relative"
              >
                <Link href={items.link}>{items.title}</Link>
                <span className="block size-0 bg-primary rounded-full group-hover:size-5 -z-10 blur transition-all duration-300 absolute top-1 left-[50%] translate-x-[-50%]" />
              </li>
            ))}
          </ul>
          <AnimateButton>Contact me</AnimateButton>
        </div>
      </div>
    </div>
  );
}

export function Menu() {
  return (
    <Magnetic>
      <div className="size-15 bg-primary rounded-full flex flex-col gap-2 items-center justify-center cursor-pointer">
        <span className="bg-white h-0.5 w-7 block" />
        <span className="bg-white h-0.5 w-7 block" />
        <span className="bg-white h-0.5 w-7 block" />
      </div>
    </Magnetic>
  );
}

export function AnimateButton({
  children,
  className,
  backgroundColor,
  iconColor,
}: {
  children: React.ReactNode;
  className?: string;
  backgroundColor?: string;
  iconColor?: string;
}) {
  return (
    <Magnetic>
      <Button
        size="lg"
        className={cn(
          "bg-transparent hover:bg-transparent text-primary group relative",
          className
        )}
      >
        <div
          className={cn(
            "overflow-hidden h-[1.2rem] text-white p-4 rounded-full flex items-center justify-center bg-primary",
            backgroundColor
          )}
        >
          <p className="text-[.9rem] font-heading">{children}</p>
        </div>
        <span
          className={cn(
            "absolute top-0 -right-5 size-8 text-white bg-primary rounded-full flex items-center justify-center -rotate-40 group-hover:rotate-0 transition-all duration-300",
            iconColor
          )}
        >
          <ArrowRightIcon className="size-5" />
        </span>
      </Button>
    </Magnetic>
  );
}

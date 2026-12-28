"use client";

import { Maximize, Minimize } from "lucide-react";
import LanguageSwitcher from "../core/LanguageSwitcher";
import ThemeSwitcher from "../core/ThemeSwitch";

interface ToolbarProps {
  isReduced: boolean;
  onToggleSize: () => void;
}

export default function Toolbar({ isReduced, onToggleSize }: ToolbarProps) {
  return (
    <div className="absolute top-0 right-0 w-auto h-[47px]  items-center justify-between text-sm text-neutral-content bg-neutral pr-2 pl-4 rounded-bl-[20px] z-70 cursor-grab flex">
      {/* CustomBorderRadius MobileNav left Border */}
      <div className="absolute top-3 -left-5 rotate-90 z-70">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
      {/* CustomBorderRadius MobileNav right Border */}
      <div className="absolute -bottom-5 right-3 rotate-90 z-70">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
      <div className="pr-2 pb-1">
        <LanguageSwitcher />
      </div>
      <div className="relative overflow-hidden h-5 group px-2">
        <div
          className="transition-transform duration-300 transform group-hover:-translate-y-5"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="block">
            <ThemeSwitcher position="top" />
          </div>
          <div className="block">
            <ThemeSwitcher position="bottom" />
          </div>
        </div>
      </div>
      <div className="relative h-5 w-5 m-2 pb-6">
        <button
          aria-label={
            isReduced
              ? "Passer en plein écran"
              : "Réduire la fenêtre"
          }
          onClick={onToggleSize}
          className="group relative h-5 w-5 overflow-hidden focus:outline-none"
        >
          <span className="flex flex-col transition-transform duration-300 transform group-hover:-translate-y-5">
            <span className="flex h-5 w-5 items-center justify-center leading-none">
              {isReduced ? (
                <Minimize size={17} className="text-base-content" />
              ) : (
                <Maximize size={17} className="text-base-content" />
              )}
            </span>
            <span className="flex h-5 w-5 items-center justify-center leading-none">
              {isReduced ? (
                <Maximize size={17} className="text-base-content" />
              ) : (
                <Minimize size={17} className="text-base-content" />
              )}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}

"use client";

import { memo } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = memo(function Footer({
  isMobile,
}: {
  isMobile: boolean;
}) {
  return (
    <div
      className={`absolute bottom-0 right-0 w-auto h-[47px] flex items-center space-x-2 text-neutral-content bg-neutral px-4 shadow-[-1px_-1px_10px_0px_rgba(0,_0,_0,_0.1)] rounded-tl-3xl z-70 ${isMobile ? "text-xs" : ""}`}
    >
      {/* CustomBorderRadius Footer Top right corner */}
      <div className="absolute -top-4 right-1 z-70">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 16V0C16 8.83656 8.83656 16 0 16H16Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
      {/* CustomBorderRadius Footer Bottom left corner */}
      <div className="absolute bottom-3 -left-[15px] md:bottom-3 md:-left-4 z-70">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 16V0C16 8.83656 8.83656 16 0 16H16Z"
            fill="var(--color-neutral)"
          ></path>
        </svg>
      </div>
      {/* Socials */}
      <div className="flex items-center space-x-6">
        {/* Github */}
        <div className="relative h-5 w-5 overflow-hidden group">
          <a
            href="https://github.com/Mazzarno"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-neutral-content transition-transform duration-300 group-hover:-translate-y-5"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://github.com/Mazzarno"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-indigo-500 transition-transform duration-300 translate-y-5 group-hover:translate-y-0"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
        </div>
        {/* Linkedin */}
        <div className="relative h-5 w-5 overflow-hidden group">
          <a
            href="https://www.linkedin.com/in/alexis-germain/"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-neutral-content transition-transform duration-300 group-hover:-translate-y-5"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/alexis-germain/"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-indigo-500 transition-transform duration-300 translate-y-5 group-hover:translate-y-0"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>

        {/* Mail */}

        <div className="relative h-5 w-5 overflow-hidden group">
          <a
            href="mailto:contact@alexis-germain.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-neutral-content transition-transform duration-300 group-hover:-translate-y-5"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="mailto:contact@alexis-germain.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex h-5 w-5 items-center justify-center leading-none text-indigo-500 transition-transform duration-300 translate-y-5 group-hover:translate-y-0"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </div>
  );
});

export default Footer;

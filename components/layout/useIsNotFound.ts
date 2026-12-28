"use client";

import { useSelectedLayoutSegment } from "next/navigation";

// Segment que Next.js donne à la page 404 de l'application.
const NOT_FOUND_SEGMENT = "/_not-found";

export const useIsNotFound = () =>
  useSelectedLayoutSegment() === NOT_FOUND_SEGMENT;

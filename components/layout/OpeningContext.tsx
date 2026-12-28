"use client";

import { createContext, useContext } from "react";

// Vrai dès que le site s'ouvre, après l'écran de chargement s'il y en a un.
export const OpeningContext = createContext(false);

export const useIsOpen = () => useContext(OpeningContext);

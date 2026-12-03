"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { Project } from "@/content/projects";

type ShellContextValue = {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  projectId: Project["id"] | null;
  openProject: (id: Project["id"]) => void;
  closeProject: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  returnFocusRef: RefObject<HTMLElement | null>;
};

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpenState] = useState(false);
  const [projectId, setProjectId] = useState<Project["id"] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const projectIdRef = useRef<Project["id"] | null>(null);

  useEffect(() => {
    projectIdRef.current = projectId;
  }, [projectId]);

  const rememberFocus = useCallback(() => {
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
  }, []);

  const setPaletteOpen = useCallback(
    (open: boolean) => {
      if (open) {
        if (projectIdRef.current) return;
        rememberFocus();
        setMenuOpen(false);
      }
      setPaletteOpenState(open);
    },
    [rememberFocus],
  );

  const openProject = useCallback((id: Project["id"]) => {
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      !active.closest("[cmdk-dialog]")
    ) {
      returnFocusRef.current = active;
    }
    setProjectId(id);
    setPaletteOpenState(false);
    setMenuOpen(false);
  }, []);

  const closeProject = useCallback(() => {
    setProjectId(null);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (!(event.metaKey || event.ctrlKey)) return;
      if (event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (projectIdRef.current) return;
      setMenuOpen(false);
      setPaletteOpenState((open) => {
        if (!open) {
          returnFocusRef.current =
            document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
        }
        return !open;
      });
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({
      paletteOpen,
      setPaletteOpen,
      projectId,
      openProject,
      closeProject,
      menuOpen,
      setMenuOpen,
      returnFocusRef,
    }),
    [
      paletteOpen,
      setPaletteOpen,
      projectId,
      openProject,
      closeProject,
      menuOpen,
    ],
  );

  return (
    <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
  );
}

export function useShell() {
  const value = useContext(ShellContext);
  if (!value) {
    throw new Error("useShell must be used within ShellProvider");
  }
  return value;
}

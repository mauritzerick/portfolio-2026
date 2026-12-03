"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { projects } from "@/content/projects";
import { useShell } from "@/components/shell";
import { sectionLinks, siteRoutes } from "@/components/site-routes";

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { paletteOpen, setPaletteOpen, openProject } = useShell();

  const go = (href: string) => {
    setPaletteOpen(false);
    router.push(href);
  };

  return (
    <Command.Dialog
      open={paletteOpen}
      onOpenChange={setPaletteOpen}
      label="Command palette"
      loop
      vimBindings={false}
      contentClassName="cmdk-dialog"
      overlayClassName="cmdk-overlay"
    >
      <Command.Input placeholder="Search" aria-label="Search" />
      <Command.List label="Suggestions">
        <Command.Empty className="meta px-4 py-6">No matches.</Command.Empty>
        <Command.Group heading="Pages">
          {siteRoutes.map((route) => (
            <Command.Item
              key={route.href}
              value={`page ${route.label}`}
              onSelect={() => go(route.href)}
            >
              {route.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Sections">
          {sectionLinks.map((section) => (
            <Command.Item
              key={section.href}
              value={`section ${section.label}`}
              onSelect={() => go(section.href)}
            >
              {section.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Lab projects">
          {projects.map((project) => (
            <Command.Item
              key={project.id}
              value={`project ${project.id} ${project.title}`}
              keywords={[project.status]}
              onSelect={() => openProject(project.id)}
            >
              <span>{project.title}</span>
              <span className="meta">{project.id}</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Actions">
          <Command.Item
            value="action toggle theme"
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              setPaletteOpen(false);
            }}
          >
            Toggle theme
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}

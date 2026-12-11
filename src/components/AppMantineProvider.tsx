"use client";

import {
  COLOR_SCHEME_STORAGE_KEY,
  isForcedLightPath,
} from "@/lib/color-scheme";
import {
  localStorageColorSchemeManager,
  MantineColorScheme,
  MantineColorSchemeManager,
  MantineProvider,
  MantineThemeOverride,
  v8CssVariablesResolver,
} from "@mantine/core";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";

const DEFAULT_SCHEME: MantineColorScheme = "auto";

type RouteAwareManager = MantineColorSchemeManager & {
  /** Push the stored (real) preference back into MantineProvider state. */
  sync: () => void;
};

/**
 * Wraps Mantine's localStorage manager so that, on forced-light routes, the
 * provider's initial read is "light" (no dark frame during hydration), while
 * the visitor's saved preference in localStorage is never overwritten.
 */
function createRouteAwareManager(): RouteAwareManager {
  const base = localStorageColorSchemeManager({
    key: COLOR_SCHEME_STORAGE_KEY,
  });
  let onUpdate: ((scheme: MantineColorScheme) => void) | null = null;

  return {
    get: (defaultValue) =>
      typeof window !== "undefined" &&
      isForcedLightPath(window.location.pathname)
        ? "light"
        : base.get(defaultValue),
    set: base.set,
    subscribe: (cb) => {
      onUpdate = cb;
      base.subscribe(cb);
    },
    unsubscribe: () => {
      onUpdate = null;
      base.unsubscribe();
    },
    clear: base.clear,
    sync: () => onUpdate?.(base.get(DEFAULT_SCHEME)),
  };
}

function resolveScheme(scheme: MantineColorScheme) {
  if (scheme !== "auto") return scheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function AppMantineProvider({
  theme,
  children,
}: {
  theme: MantineThemeOverride;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [manager] = useState(createRouteAwareManager);
  const forced = isForcedLightPath(pathname);

  // Runs before paint on every client-side navigation, so switching between
  // the light-only homepage and the rest of the app never shows a wrong frame.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (forced) {
      root.setAttribute("data-mantine-color-scheme", "light");
      return;
    }
    const stored = localStorageColorSchemeManager({
      key: COLOR_SCHEME_STORAGE_KEY,
    }).get(DEFAULT_SCHEME);
    root.setAttribute("data-mantine-color-scheme", resolveScheme(stored));
    manager.sync();
  }, [forced, manager]);

  return (
    <MantineProvider
      theme={theme}
      defaultColorScheme={DEFAULT_SCHEME}
      colorSchemeManager={manager}
      forceColorScheme={forced ? "light" : undefined}
      cssVariablesResolver={v8CssVariablesResolver}
    >
      {children}
    </MantineProvider>
  );
}

import * as React from "react";

export function useIsMobile(mobileBreakpoint = 768) {
  const subscribe = React.useCallback(
    (callback: () => void) => {
      if (typeof window === "undefined") {
        return () => undefined;
      }

      const mql = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`);
      const onChange = () => callback();

      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [mobileBreakpoint]
  );

  const getSnapshot = React.useCallback(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.innerWidth < mobileBreakpoint;
  }, [mobileBreakpoint]);

  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}

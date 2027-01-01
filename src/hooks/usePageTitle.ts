import { useEffect } from "react";

/** Sets the title in the browser tab, which is also the first thing a screen reader says about a page */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} - Savory`;
  }, [title]);
}

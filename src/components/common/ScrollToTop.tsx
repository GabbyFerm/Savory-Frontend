import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Starts every new page at the top. Without it, a page opens at the old page's scroll position */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // "POP" is the browser's back and forward buttons. There the browser handles the position itself
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}

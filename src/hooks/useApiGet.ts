import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import i18n, { type TextKey } from "../i18n";
import { extractErrorMessage } from "../utils/errorHandler";

interface ApiResult<T> {
  /** The address that this result belongs to */
  url: string;
  data: T | null;
  hasFailed: boolean;
}

/**
 * Fetches data from the API when the component is shown, and again when the url changes.
 * Shows an error message if it fails. The other data hooks are built on this one.
 *
 * The message is sent in as a key, such as "recipe.loadFailed", and is translated when it is shown.
 * With a finished text, a change of language would fetch everything again.
 */
export function useApiGet<T>(url: string, errorKey: TextKey) {
  const [result, setResult] = useState<ApiResult<T> | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const response = await api.get<T>(url, { signal: controller.signal });
        setResult({ url, data: response.data, hasFailed: false });
      } catch (error: unknown) {
        // We cancelled the request ourselves, so it isn't an error
        if (controller.signal.aborted) return;

        console.error(`Failed to fetch ${url}:`, error);
        // With the key as id, two requests that fail together only show it once
        toast.error(extractErrorMessage(error, i18n.t(errorKey)), { id: errorKey });

        // If a reload failed, keep showing the data we already have
        setResult((current) =>
          current?.url === url && current.data ? current : { url, data: null, hasFailed: true }
        );
      }
    };

    fetchData();

    // Cancel when the url changes or the user leaves, so an old answer can't replace a newer one
    return () => controller.abort();
  }, [url, errorKey, reloadCount]);

  // Fetches again in the background, without showing the page as loading
  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  // A result for another url is old, so the page is still loading
  const currentResult = result?.url === url ? result : null;

  return {
    data: currentResult?.data ?? null,
    isLoading: currentResult === null,
    hasFailed: currentResult?.hasFailed ?? false,
    reload,
  };
}

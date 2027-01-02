import axios from "axios";
import i18n, { type TextKey } from "../i18n";

/** One error from the API. The values belong in the message, such as the name of an ingredient */
interface ApiError {
  code?: string;
  values?: Record<string, string | number>;
}

/** What the API answers when something is wrong: the ProblemDetails format, and our own codes */
interface ApiErrorResponse extends ApiError {
  /** An English message */
  detail?: string;
  /** English messages for each field that is wrong */
  errors?: Record<string, string[]>;
  /** The same errors as in `errors`, as codes */
  errorCodes?: Record<string, ApiError[]>;
}

/** Finds the first field that is wrong, and the first thing that is wrong with it */
const getFirst = <T>(listsByField: Record<string, T[]> | undefined): T | undefined =>
  Object.values(listsByField ?? {}).flat()[0];

/** The message in the user's language, or undefined if we have no text for this code */
const translate = ({ code, values = {} }: ApiError): string | undefined => {
  const key = `apiErrors.${code}`;

  // The code comes from the API, so TypeScript can't know that the key exists. We check it here
  return i18n.exists(key, values) ? String(i18n.t(key as TextKey, values)) : undefined;
};

/**
 * Finds the message to show when an API request has failed.
 *
 * The default message is used when the API has nothing to say that helps the user, for example
 * for a code without a text in `apiErrors`. Those are errors that only a developer can cause.
 */
export function extractErrorMessage(
  error: unknown,
  defaultMessage: string = i18n.t("api.unknownError")
): string {
  if (!axios.isAxiosError<ApiErrorResponse | undefined>(error)) return defaultMessage;
  if (!error.response) return i18n.t("api.noConnection");

  const response = error.response.data;
  const apiError = getFirst(response?.errorCodes) ?? response;
  if (apiError?.code) return translate(apiError) ?? defaultMessage;

  // Without a code, the English message is better than nothing
  return getFirst(response?.errors) ?? response?.detail ?? defaultMessage;
}

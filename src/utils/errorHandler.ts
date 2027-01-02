import axios from "axios";
import i18n from "../i18n";

/** Returns the value if it is a string with text in it, otherwise undefined */
function getText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value : undefined;
}

/**
 * Finds the first validation message.
 * New API format: { errors: { fieldName: ["message"] } }
 * Old API format: { Errors: ["message"] }
 */
function getFirstValidationMessage(data: Record<string, unknown>): string | undefined {
  const errors = data.errors ?? data.Errors;
  if (typeof errors !== "object" || errors === null) return undefined;

  return Object.values(errors).flat().map(getText).find(Boolean);
}

/**
 * Finds the message to show when an API request has failed.
 *
 * The API answers with ProblemDetails: `errors` has messages per field, `detail` explains
 * what went wrong, and `title` is only a general description like "Not Found".
 * `Message` is the API's old format.
 */
export function extractErrorMessage(
  error: unknown,
  defaultMessage: string = i18n.t("api.unknownError")
): string {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === "object" && data !== null) {
      const body = data as Record<string, unknown>;
      const message =
        getFirstValidationMessage(body) ??
        getText(body.detail) ??
        getText(body.message) ??
        getText(body.Message);

      if (message) return message;
    }

    // The API answered, but without a message that helps the user
    if (error.response) return defaultMessage;

    return i18n.t("api.noConnection");
  }

  if (error instanceof Error) return getText(error.message) ?? defaultMessage;

  return getText(error) ?? defaultMessage;
}

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export const transformErrors = (response: FetchBaseQueryError, defaultMessage: string   ): string => {
  if (
    response.data &&
    typeof response.data === "object" &&
    "message" in response.data
  ) {
    if (
      "errors" in response.data &&
      Array.isArray(response.data.errors) &&
      response.data.errors.length > 0
    ) {
      return response.data.errors[0] as string;
    }
    return response.data.message as string;
  }
  return defaultMessage;
};

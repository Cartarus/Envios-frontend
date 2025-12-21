import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { baseApi } from "./baseApi";
import { transformErrors } from "./trasformErrors";

interface RateRequest {
  origin: string;
  destination: string;
  weight: number;
  height: number;
  width: number;
  length: number;
}

export interface RateResponse {
  success: boolean;
  quote: {
    origin: string;
    destination: string;
    weightUsed: number;
    price: string;
  };
}

export const quoteApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRate: builder.mutation<RateResponse, RateRequest>({
      query: (body) => ({
        url: "/rate",
        method: "POST",
        body,
      }),
      transformErrorResponse: (response: FetchBaseQueryError) => {
        return transformErrors(response, "Error al obtener la cotización");
      },
    }),
  }),
});

export const { useGetRateMutation } = quoteApi;

import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { baseApi } from './baseApi';
import { transformErrors } from './trasformErrors';

export interface RateRequest {
  originId: string;
  destinationId: string;
  weight: number;
  height: number;
  width: number;
  length: number;
  price: number;
}

export interface Shipment {
  id: string;
  user_id: string;
  origin_id: string;
  destination_id: string;
  weight: number;
  height: number;
  width: number;
  length: number;
  price: string;
  status: string;
  created_at: string;
}

export interface RateResponse {
  success: boolean;
  shipment: Shipment;
}

export const shipmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createShipment: builder.mutation<RateResponse, RateRequest>({
      query: (body) => ({
        url: '/shipment',
        method: 'POST',
        body,
      }),
      transformErrorResponse: (response: FetchBaseQueryError) => {
        return transformErrors(response, "Error al registrar el usuario");
      },
    }),
  }),
});

export const { useCreateShipmentMutation } = shipmentApi;

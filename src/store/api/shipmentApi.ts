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

export interface ShipmentListItem {
  id: string;
  price: string;
  status: string;
  created_at: string;
  origin: string;
  destination: string;
}

export interface RateResponse {
  success: boolean;
  shipment: Shipment;
}

export interface ShipmentsResponse {
  success: boolean;
  shipments: ShipmentListItem[];
}

export interface TrackingHistoryItem {
  status: string;
  created_at: string;
  location: string;
}

export interface ShipmentDetail {
  id: string;
  price: string;
  created_at: string;
  originId: string;
  destinationId: string;
  origin: string;
  destination: string;
  weight: number;
  height: number;
  width: number;
  length: number;
}

export interface ShipmentDetailResponse {
  success: boolean;
  shipment: ShipmentDetail;
  trackingHistory: TrackingHistoryItem[];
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
      invalidatesTags: ['Shipments'],
    }),
    getShipments: builder.query<ShipmentsResponse, void>({
      query: () => ({
        url: '/shipment',
        method: 'GET',
      }),
      providesTags: ['Shipments'],
      transformErrorResponse: (response: FetchBaseQueryError) => {
        return transformErrors(response, "Error al obtener los envíos");
      },
    }),
    getShipmentById: builder.query<ShipmentDetailResponse, string>({
      query: (id) => ({
        url: `/shipment/${id}`,
        method: 'GET',
      }),
      transformErrorResponse: (response: FetchBaseQueryError) => {
        return transformErrors(response, "Error al obtener el detalle del envío");
      },
    }),
  }),
});

export const { useCreateShipmentMutation, useGetShipmentsQuery, useGetShipmentByIdQuery } = shipmentApi;

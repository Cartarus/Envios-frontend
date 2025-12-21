import { baseApi } from "./baseApi";

interface Location {
  id: string;
  code: string;
  name: string;
}

interface LocationsResponse {
  success: boolean;
  locations: Location[];
}

export const locationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLocations: builder.query<LocationsResponse, void>({
      query: () => '/location',
    }),
  }),
});

export const { useGetLocationsQuery } = locationsApi;

import { baseApi } from './baseApi'

interface LoginRequest {
  email: string
  password: string
}

interface LoginResponse {
  success: boolean
  user: {
    id: string
    name: string
    email: string
  }
  token: string
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useLoginMutation } = authApi

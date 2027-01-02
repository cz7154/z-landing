export interface ApiResult<T> {
  data: T
  status: number
  message?: string
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  headers?: HeadersInit
  query?: Record<string, string | number | boolean | undefined>
  body?: BodyInit | Record<string, unknown> | unknown[]
  signal?: AbortSignal
}

export class ApiError extends Error {
  status: number
  data: unknown

  constructor(message: string, status = 0, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

function getMessage(data: unknown, fallback: string) {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const message = (data as { message?: unknown }).message
    if (typeof message === 'string' && message.length > 0) {
      return message
    }
  }

  return fallback
}

/** Shared request wrapper: normalizes headers, result shape, and HTTP errors. */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<ApiResult<T>> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body !== undefined && !headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }

  try {
    const response = await $fetch.raw<T>(path, {
      // Same-origin in development and production; dev Vite proxy and production Nginx handle routing.
      baseURL: '/api/backend',
      method: options.method || 'GET',
      headers,
      query: options.query,
      body: options.body,
      signal: options.signal
    })

    return {
      data: response._data as T,
      status: response.status,
      message: getMessage(response._data, response.statusText)
    }
  } catch (error: unknown) {
    const fetchError = error as {
      message?: string
      response?: { status?: number, _data?: unknown }
      data?: unknown
    }
    const data = fetchError.response?._data ?? fetchError.data
    throw new ApiError(
      getMessage(data, fetchError.message || 'Request failed'),
      fetchError.response?.status || 0,
      data
    )
  }
}

import { clearAccessToken, getAccessToken } from '@/lib/auth/session-storage'

/**
 * Client HTTP unique de l'application.
 * Tant que NEXT_PUBLIC_API_URL n'est pas défini, les services basculent
 * automatiquement sur leurs données fictives (*.mock.ts).
 */

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/+$/, '')

export function isApiConfigured() {
  return API_BASE_URL.length > 0
}

/** Endpoints REST consommés par les services (hypothèses à aligner avec FastAPI). */
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
  },
  predictions: {
    predict: '/predictions',
    list: '/predictions',
    detail: (id: string) => `/predictions/${id}`,
  },
  dashboard: {
    overview: '/dashboard/overview',
  },
  analytics: {
    overview: '/analytics/overview',
  },
  notifications: {
    list: '/notifications',
  },
} as const

export class ApiError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(message: string, status = 0, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }

  get isNetworkError() {
    return this.status === 0
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  headers?: HeadersInit
  timeoutMs?: number
  auth?: boolean
}

const DEFAULT_TIMEOUT_MS = 20_000

async function parseErrorPayload(response: Response): Promise<string | undefined> {
  try {
    const payload = (await response.json()) as { detail?: unknown; message?: unknown }
    if (typeof payload.detail === 'string') return payload.detail
    if (typeof payload.message === 'string') return payload.message
    if (Array.isArray(payload.detail)) {
      return payload.detail
        .map((item) => (typeof item === 'object' && item && 'msg' in item ? String(item.msg) : String(item)))
        .join(', ')
    }
  } catch {
    // réponse non JSON (proxy, gateway…)
  }
  return undefined
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers: customHeaders, timeoutMs = DEFAULT_TIMEOUT_MS, auth = true } = options
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const headers = new Headers(customHeaders)
    headers.set('Accept', 'application/json')
    if (body !== undefined) headers.set('Content-Type', 'application/json')
    if (auth) {
      const token = getAccessToken()
      if (token) headers.set('Authorization', `Bearer ${token}`)
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
      credentials: 'same-origin',
    })

    if (response.status === 401) clearAccessToken()

    if (!response.ok) {
      const message = await parseErrorPayload(response)
      throw new ApiError(
        message ?? `Le service a répondu avec le statut ${response.status}.`,
        response.status,
      )
    }

    if (response.status === 204) return undefined as T
    return (await response.json()) as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError("Le serveur d'analyse met trop de temps à répondre.", 408)
    }
    throw new ApiError("Impossible de joindre le serveur d'analyse.", 0, error)
  } finally {
    clearTimeout(timeout)
  }
}

export const apiClient = {
  request,
  get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'POST', body }),
  patch: <T>(path: string, body: unknown, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'PATCH', body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'DELETE' }),
}

/** Latence simulée pour les services fictifs. */
export function mockDelay(min = 280, max = 620) {
  const duration = min + Math.random() * (max - min)
  return new Promise<void>((resolve) => setTimeout(resolve, duration))
}

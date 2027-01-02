import { apiRequest, type ApiResult } from '../client'

/** Request used only by the API demo page. The server payload is intentionally unknown. */
export function getCaptcha(signal?: AbortSignal): Promise<ApiResult<unknown>> {
  return apiRequest<unknown>('/api/base/captcha', {
    method: 'POST',
    signal
  })
}

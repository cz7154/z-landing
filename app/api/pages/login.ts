import { apiRequest, type ApiResult } from '../client'

export interface LoginCaptchaPayload {
  code: number | string
  message?: string
  msg?: string
  data?: {
    picPath?: string
    captchaId?: string
  }
}

export function getLoginCaptcha(signal?: AbortSignal): Promise<ApiResult<LoginCaptchaPayload>> {
  return apiRequest<LoginCaptchaPayload>('/api/base/captcha', {
    method: 'POST',
    signal
  })
}

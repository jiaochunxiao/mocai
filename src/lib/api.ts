/** 本地发布代理（server/index.mjs）的前端客户端 */

export interface ServerStatus {
  online: boolean
  configured: boolean
  appid?: string
  message?: string
}

export interface PublishForm {
  title: string
  author: string
  digest: string
  content: string
  thumbMediaId: string
  sourceUrl: string
  needOpenComment: number
  onlyFansCanComment: number
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  const data = (await res.json()) as T & { error?: string; errcode?: number; errmsg?: string }
  if (!res.ok || data.error || (data.errcode && data.errcode !== 0)) {
    const msg = data.error || (data.errcode ? `微信错误 ${data.errcode}：${data.errmsg}` : `请求失败（${res.status}）`)
    throw new Error(msg)
  }
  return data
}

export const api = {
  status: () => request<ServerStatus>('/api/wx/status'),

  /** 上传正文内图片（uploadimg），返回微信 URL */
  uploadContentImage: (base64: string, filename: string) =>
    request<{ url: string }>('/api/wx/uploadimg', {
      method: 'POST',
      body: JSON.stringify({ base64, filename }),
    }),

  /** 上传永久封面素材，返回 media_id */
  uploadCover: (base64: string, filename: string) =>
    request<{ mediaId: string }>('/api/wx/cover', {
      method: 'POST',
      body: JSON.stringify({ base64, filename }),
    }),

  /** 预处理正文：把 base64 / 外链图片全部换成微信 URL */
  prepareContent: (html: string) =>
    request<{ html: string; uploaded: number }>('/api/wx/prepare', {
      method: 'POST',
      body: JSON.stringify({ html }),
    }),

  /** 新建草稿 */
  addDraft: (form: PublishForm) =>
    request<{ mediaId: string }>('/api/wx/draft', {
      method: 'POST',
      body: JSON.stringify(form),
    }),

  /** 发布草稿（仅认证公众号） */
  publish: (mediaId: string) =>
    request<{ publishId: string }>('/api/wx/publish', {
      method: 'POST',
      body: JSON.stringify({ mediaId }),
    }),
}

/** File / Blob → base64（不含 data: 前缀） */
export function fileToBase64(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result)
      resolve(result.slice(result.indexOf(',') + 1))
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

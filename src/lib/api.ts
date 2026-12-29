const API_BASE = (import.meta as { env?: { VITE_API_BASE?: string } }).env?.VITE_API_BASE || ''

type ProjectCard = {
  subdomain: string
  name: string
  description: string
  occasion: string
  created_at: string
  public: boolean
  online: boolean
}

type JsonBody = { data?: unknown; error?: string }

async function request<T>(path: string, opts: RequestInit = {}): Promise<{ ok: boolean; data?: T; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...opts.headers },
      ...opts,
    })
    const json = (await res.json()) as JsonBody
    return { ok: res.ok, data: json.data as T, error: json.error }
  } catch (e) {
    return { ok: false, error: String(e) }
  }
}

export const api = {
  getProjects: () => request<ProjectCard[]>('/api.php?action=list'),
  createProject: (body: FormData) =>
    fetch(`${API_BASE}/api.php?action=upload`, { method: 'POST', body }).then(async (res) => {
      const json = (await res.json()) as JsonBody
      return { ok: res.ok, data: json.data, error: json.error }
    }),
  updateProject: (subdomain: string, body: Record<string, unknown>) =>
    request(`/api.php?action=update&subdomain=${encodeURIComponent(subdomain)}`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  deleteProject: (subdomain: string) =>
    request(`/api.php?action=delete&subdomain=${encodeURIComponent(subdomain)}`, {
      method: 'POST',
    }),
}

export type { ProjectCard }

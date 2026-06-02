const BASE_URL = "https://shipping.ifrstech.com";

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `HTTP ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function fetchRows({ page = 1, pageSize = 12, q = "" } = {}) {
  const qs = new URLSearchParams({ page, pageSize });
  if (q) qs.set("q", q);
  return request(`/api/rows?${qs.toString()}`);
}

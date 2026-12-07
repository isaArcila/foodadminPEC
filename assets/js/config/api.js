const API_URL = "http://localhost:3001/api";
const getToken = () => sessionStorage.getItem("token");
const headers = () => ({ "Content-Type": "application/json", ...(getToken() && { Authorization: `Bearer ${getToken()}` }) });
const httpMsg = (s, m) => (s === 401 ? "401: sesión inválida o expirada. " : s === 403 ? "403: no tienes permisos. " : "") + (m || `Error HTTP ${s}`);

// Cliente con FETCH
async function fetchApi(path, method = "GET", body) {
  let r;
  try { r = await fetch(API_URL + path, { method, headers: headers(), body: body ? JSON.stringify(body) : undefined }); }
  catch { throw new Error("Sin conexión con el servidor"); }
  const json = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(httpMsg(r.status, json.message));
  return json;
}
// Cliente con AXIOS
async function axiosApi(path, method = "GET", body) {
  try { return (await axios({ url: API_URL + path, method, headers: headers(), data: body })).data; }
  catch (e) {
    if (!e.response) throw new Error("Sin conexión con el servidor");
    throw new Error(httpMsg(e.response.status, e.response.data?.message));
  }
}

// Fábrica CRUD genérica: recibe fetchApi o axiosApi y la ruta base
const crudService = (api, base) => ({
  list: (q = "") => api(`${base}${q}`), get: id => api(`${base}/${id}`),
  create: d => api(base, "POST", d), update: (id, d) => api(`${base}/${id}`, "PUT", d), remove: id => api(`${base}/${id}`, "DELETE")
});

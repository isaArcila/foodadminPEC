// Motor CRUD compartido. Cada módulo (products.js, categories.js...) se registra en MODULES.
const MODULES = {};
const sel = k => ({ options: k });
const list_ = r => r.data || [];
const LABELS = {
  image: "Imagen", name: "Nombre", price: "Precio", country: "País", category: "Categoría", available: "Disponible",
  description: "Descripción", code: "Código", flag: "Bandera", email: "Correo", phone: "Teléfono", role: "Rol"
};
let pendingNew = null; // acceso rápido: abre el formulario "Nuevo" al llegar al módulo
function quickNew(key) { pendingNew = key; location.hash = "#" + key; }
const IMG_DEFAULT = "assets/images/logo.svg"; // imagen por defecto cuando no hay foto o la URL falla
const cell = (c, v) => c === "image" ? `<img class="thumb" src="${v ? esc(v) : IMG_DEFAULT}" alt="" onerror="this.onerror=null;this.src='${IMG_DEFAULT}'">`
  : c === "price" ? "$" + Number(v).toLocaleString("es-CO") : show(v);
const show = v => v === true ? "✅" : v === false ? "❌" : esc(v && typeof v === "object" ? v.name : v);
let opts = {};

async function loadOptions() { // Promise.all: carga concurrente para los selects
  const [c, p, r] = await Promise.all([countryService.list(), categoryService.list(), loadRoles()]);
  const f = a => list_(a).map(o => [o._id, o.name]);
  opts = { countries: f(c), categories: f(p), roles: r };
}

async function showModule(key) {
  const m = MODULES[key];
  view.innerHTML = `<div class="d-flex flex-wrap gap-2 justify-content-between mb-3"><h3>${m.title}</h3>
  <div class="d-flex gap-2 flex-wrap">${key === "products" ? `<input id="s" class="form-control w-auto" placeholder="Buscar..."><select id="fc" class="form-select w-auto"></select><select id="fk" class="form-select w-auto"></select>` : ""}
  <button id="new" class="btn btn-warning">+ Nuevo</button></div></div><div id="tbl" class="table-responsive bg-white rounded shadow-sm"></div>`;
  const load = async (query = "") => {
    loading(true);
    try { render(list_(await m.svc.list(query))); } catch (e) { notify(e.message, "danger"); } finally { loading(false); }
  };
  loading(true);
  try { await loadOptions(); } catch (e) { notify(e.message, "danger"); } finally { loading(false); }
  if (key === "products") {
    fc.innerHTML = `<option value="">Todos los países</option>` + opts.countries.map(o => `<option value="${o[0]}">${esc(o[1])}</option>`).join("");
    fk.innerHTML = `<option value="">Todas las categorías</option>` + opts.categories.map(o => `<option value="${o[0]}">${esc(o[1])}</option>`).join("");
    [s, fc, fk].forEach(el => el.oninput = () => load(`?search=${encodeURIComponent(s.value)}&country=${fc.value}&category=${fk.value}`));
  }
  function render(rows) {
    if (!rows.length) { tbl.innerHTML = `<p class="p-4 text-center text-muted">No hay registros.</p>`; return; }
    tbl.innerHTML = `<table class="table table-hover align-middle mb-0"><thead><tr>${m.cols.map(c => `<th>${LABELS[c] || c}</th>`).join("")}<th></th></tr></thead><tbody>` +
      rows.map(r => `<tr>${m.cols.map(c => `<td>${cell(c, r[c])}</td>`).join("")}<td class="text-end text-nowrap"><div class="d-flex gap-1 justify-content-end">
      <button class="btn btn-sm btn-outline-primary" data-e="${r._id}">✏️</button><button class="btn btn-sm btn-outline-danger" data-d="${r._id}">🗑️</button></div></td></tr>`).join("") + "</tbody></table>";
    tbl.querySelectorAll("[data-e]").forEach(b => b.onclick = () => form(b.dataset.e));
    tbl.querySelectorAll("[data-d]").forEach(b => b.onclick = () => del(b.dataset.d));
  }
  // PROMESAS: .then() / .catch() / .finally()
  function del(id) {
    if (!confirm("¿Eliminar este registro?")) return;
    loading(true);
    m.svc.remove(id)
      .then(() => { notify("Eliminado"); return load(); })
      .catch(e => notify(e.message, "danger"))
      .finally(() => loading(false));
  }
  async function form(id) {
    let d = {}; loading(true);
    try { if (id) d = (await m.svc.get(id)).data || {}; } catch (e) { notify(e.message, "danger"); return; } finally { loading(false); }
    const inputs = m.fields.map(([n, label, t, req]) => {
      const v = d[n] && typeof d[n] === "object" ? d[n]._id : d[n];
      if (typeof t === "object") return `<label>${label}</label><select name="${n}" class="form-select mb-2" ${req ? "required" : ""}><option value="">--</option>${opts[t.options].map(o => `<option value="${o[0]}" ${o[0] === v ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select>`;
      if (t === "checkbox") return `<div class="form-check mb-2"><input type="checkbox" name="${n}" class="form-check-input" ${v !== false ? "checked" : ""}> <label>${label}</label></div>`;
      const needed = n === "password" ? !id : req;
      return `<label>${label}</label><input name="${n}" type="${t}" step="any" class="form-control mb-2" value="${t === "password" ? "" : esc(v)}" ${needed ? "required" : ""}>`;
    }).join("");
    document.getElementById("modalBox")?.remove();
    document.body.insertAdjacentHTML("beforeend", `<div class="modal fade" id="modalBox"><div class="modal-dialog"><form class="modal-content p-3" id="f">
      <h5>${id ? "Editar" : "Nuevo"} — ${m.title}</h5>${inputs}<button class="btn btn-warning mt-2">Guardar</button></form></div></div>`);
    const modal = new bootstrap.Modal(document.getElementById("modalBox")); modal.show();
    document.getElementById("f").onsubmit = async e => {
      e.preventDefault(); const body = {};
      m.fields.forEach(([n, , t]) => {
        const el = e.target.elements[n]; const v = t === "checkbox" ? el.checked : el.value.trim();
        if (v === "") return; body[n] = t === "number" ? Number(v) : v;
      });
      loading(true);
      try { id ? await m.svc.update(id, body) : await m.svc.create(body); notify("Guardado correctamente"); modal.hide(); await load(); }
      catch (err) { notify(err.message, "danger"); } finally { loading(false); }
    };
  }
  document.getElementById("new").onclick = () => form();
  load();
  if (pendingNew === key) { pendingNew = null; form(); }
}

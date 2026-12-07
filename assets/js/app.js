function dashboard() {
  view.innerHTML = `<h3>📊 Dashboard</h3><div class="row g-3" id="cards"></div>
    <h5 class="mt-4">Accesos rápidos</h5><div class="d-flex flex-wrap gap-2">${[["products","Producto"],["categories","Categoría"],["countries","País"],["users","Usuario"]].map(([k,t]) => `<button class="btn btn-outline-warning" onclick="quickNew('${k}')">+ Nuevo ${t}</button>`).join("")}</div>`;
  loading(true);
 
  Promise.all([productService.list(), categoryService.list(), countryService.list(), userService.list()])
    .then(([p, c, pa, u]) => {
      const items = [["🍕 Productos", p.data.length, "products"], ["🏷️ Categorías", c.data.length, "categories"], ["🌎 Países", pa.data.length, "countries"], ["👤 Usuarios", u.data.length, "users"]];
      cards.innerHTML = items.map(([t, n, k]) => `<div class="col-6 col-lg-3"><a href="#${k}" class="text-decoration-none text-dark"><div class="card stat p-3"><small>${t}</small><h2>${n}</h2></div></a></div>`).join("");
    })
    .catch(e => notify(e.message, "danger"))
    .finally(() => loading(false));
}
function route() {
  const k = location.hash.slice(1) || "dashboard";
  highlightSidebar(k);
  MODULES[k] ? showModule(k) : dashboard();
}
loginForm.onsubmit = doLogin;
initNavbar();
window.onhashchange = () => getToken() && route();
if (getToken()) startApp();

async function doLogin(e) {
  e.preventDefault(); loading(true);
  try {
    const r = await authService.login(email.value.trim(), password.value);
    sessionStorage.setItem("token", r.data?.token || r.token);
    password.value = ""; await startApp();
  } catch (err) { notify(err.message, "danger"); } finally { loading(false); }
}
async function startApp() {
  try {
    const p = await authService.profile(); const u = p.data?.user || p.data || p;
    const role = u.role || roleFromToken();
    if (role !== "administrador") { logout_(); notify("Acceso solo para administradores", "warning"); return; }
    setNavbarUser(u);
    login.classList.add("d-none"); app.classList.remove("d-none"); route();
  } catch (err) { logout_(); notify(err.message, "danger"); }
}
function logout_() { sessionStorage.removeItem("token"); app.classList.add("d-none"); login.classList.remove("d-none"); }

// Lee el rol guardado dentro del JWT (solo lectura; el servidor es quien valida)
function roleFromToken() {
  try { return JSON.parse(atob(getToken().split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role; } catch { return null; }
}

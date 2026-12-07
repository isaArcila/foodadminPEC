const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const loading = on => document.getElementById("loader").classList.toggle("d-none", !on);
function notify(msg, type = "success") {
  const d = document.createElement("div"); d.className = `alert alert-${type} shadow`; d.textContent = msg;
  document.getElementById("toasts").appendChild(d); setTimeout(() => d.remove(), 3500);
}
